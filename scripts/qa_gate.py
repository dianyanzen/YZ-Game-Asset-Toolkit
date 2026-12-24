"""Manual reproducible core QA for a clean toolkit checkout. No hosted CI required."""
import argparse
import datetime as dt
import importlib.metadata
import json
import os
from pathlib import Path
import platform
import shutil
import subprocess
import sys
import zipfile
import hashlib

ROOT = Path(__file__).resolve().parents[1]
ENV = dict(os.environ, PYTHONPATH=str(ROOT / 'src'), PYTHONDONTWRITEBYTECODE='1', CI='1')


def run(args, *, timeout=180):
    return subprocess.run(args, cwd=ROOT, env=ENV, stdout=subprocess.PIPE,
                          stderr=subprocess.STDOUT, text=True, errors='replace', timeout=timeout)


def executable(name):
    found = shutil.which(name)
    if not found:
        raise RuntimeError(f'Missing required tool: {name}')
    return found


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--output', required=True, help='New directory for local logs and report')
    a = p.parse_args()
    output = Path(a.output).resolve()
    if output.is_relative_to(ROOT):
        p.error('Choose an output directory outside the checkout')
    git = executable('git')
    node = executable('node')
    npm = executable('npm.cmd' if os.name == 'nt' else 'npm')
    if run([git, 'status', '--porcelain']).stdout.strip():
        p.error('Run from a clean committed checkout')
    sha_result = run([git, 'rev-parse', 'HEAD'])
    if sha_result.returncode:
        p.error('Cannot identify commit')
    sha = sha_result.stdout.strip()
    output.mkdir(parents=True, exist_ok=False)
    expected = (ROOT / 'requirements.txt').read_text(encoding='utf-8').strip().split('==',1)[1]
    actual = importlib.metadata.version('Pillow')
    report = {'commit':sha, 'utc':dt.datetime.now(dt.timezone.utc).isoformat(),
              'platform':platform.system(), 'python':platform.python_version(),
              'node':run([node,'--version']).stdout.strip(), 'pillow':actual,
              'pillow_pin':expected, 'pinned_dependency_match':actual==expected,
              'scope':'local core QA only; not full release or independent hosted CI',
              'checks':[]}
    def check(name, args):
        try:
            result = run(args)
            (output/f'{name}.log').write_text(result.stdout, encoding='utf-8')
            report['checks'].append({'name':name,'status':'PASS' if result.returncode==0 else 'FAIL',
                                     'exit_code':result.returncode})
        except subprocess.TimeoutExpired:
            report['checks'].append({'name':name,'status':'TIMEOUT'})
    check('python-tests',[sys.executable,'-m','unittest','discover','-s','tests','-p','test_*.py','-v'])
    check('node-tests',[npm,'test'])
    check('installer-rebuild',[node,'installer/build.mjs'])
    check('installer-parity',[git,'diff','--exit-code','--','installer/index.html'])
    check('portable-build',[sys.executable,'packaging/build_portable.py',str(output/'portable.zip')])
    try:
        with zipfile.ZipFile(output/'portable.zip') as z:
            assert z.testzip() is None
            checks = [line.split('  ',1) for line in z.read('SHA256SUMS.txt').decode().splitlines()]
            assert checks and all(hashlib.sha256(z.read(name)).hexdigest()==digest for digest,name in checks)
            assert {'LICENSE','NOTICE.md'} <= set(z.namelist())
        report['checks'].append({'name':'portable-checksums','status':'PASS','files':len(checks)})
    except (OSError,ValueError,KeyError,AssertionError,zipfile.BadZipFile):
        report['checks'].append({'name':'portable-checksums','status':'FAIL'})
    cargo=shutil.which('cargo')
    if cargo:
        report['checks'].append({'name':'rust','status':'NOT_RUN','reason':'run separate pinned Rust gate'})
    else:
        report['checks'].append({'name':'rust','status':'NOT_RUN','reason':'cargo unavailable'})
    current=run([git,'rev-parse','HEAD']).stdout.strip()
    clean=not run([git,'status','--porcelain']).stdout.strip()
    report['checkout_unchanged']=current==sha and clean
    required=[c for c in report['checks'] if c['name']!='rust']
    report['core_status']='PASS' if report['checkout_unchanged'] and all(c['status']=='PASS' for c in required) else 'FAIL'
    report['full_release_status']='NOT_VERIFIED'
    (output/'report.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
    print(json.dumps(report,indent=2))
    return 0 if report['core_status']=='PASS' else 1


if __name__=='__main__':
    sys.exit(main())
