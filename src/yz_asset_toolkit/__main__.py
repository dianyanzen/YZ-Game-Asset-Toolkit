import argparse
import json
import sys
from .core import atlas, generate, validate
from .atomic import validate_atomic


def main(argv=None):
    parser = argparse.ArgumentParser(description='Local sprite toolkit')
    commands = parser.add_subparsers(dest='command', required=True)
    demo = commands.add_parser('demo')
    demo.add_argument('project')
    demo.add_argument('--size', type=int, default=64)
    demo.add_argument('--frames', type=int, default=8)
    check = commands.add_parser('validate')
    check.add_argument('project')
    atomic = commands.add_parser('atomic-validate')
    atomic.add_argument('project')
    pack = commands.add_parser('atlas')
    pack.add_argument('project')
    pack.add_argument('output')
    args = parser.parse_args(argv)
    try:
        if args.command == 'demo':
            result = generate(args.project, args.size, args.frames)
        elif args.command == 'validate':
            result = validate(args.project)
        elif args.command == 'atomic-validate':
            result = validate_atomic(args.project)
        else:
            result = atlas(args.project, args.output)
        print(json.dumps(result, indent=2))
        return 0 if result.get('ok', True) else 1
    except (OSError, ValueError) as exc:
        print(json.dumps({'ok': False, 'error': str(exc)}), file=sys.stderr)
        return 1


if __name__ == '__main__':
    raise SystemExit(main())
