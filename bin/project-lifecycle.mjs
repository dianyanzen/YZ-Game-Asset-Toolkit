import { constants, copyFileSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, renameSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const NAME = 'YZ-Creator-Studio';
function requireDirectory(path) {
  const stat = lstatSync(path);
  if (!stat.isDirectory() || stat.isSymbolicLink()) throw Error('Expected a real directory: '+path);
}
function checkInstall(target) {
  requireDirectory(target);
  const marker = join(target,'project.json');
  const stat = lstatSync(marker);
  if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 65536) throw Error('Invalid installation marker');
  const data = JSON.parse(readFileSync(marker,'utf8'));
  if (data.schema !== 1 || data.mode !== 'offline' || data.export !== 'manual' || !Array.isArray(data.detected)) throw Error('Unrecognized installation');
  return data;
}
export function lifecycle(project, action, apply=false, studio=fileURLToPath(new URL('../studio/index.html',import.meta.url))) {
  if (!['update','archive'].includes(action)) throw Error('Unsupported operation');
  const root = realpathSync(resolve(project));
  requireDirectory(root);
  const target = join(root,NAME), marker=checkInstall(target);
  const plan = {action,target,dryRun:!apply,retainsAllOldFiles:true};
  if (!apply) return plan;
  // Unique sibling workspace; no recursive deletion or modification of game files.
  // External concurrent writers are not supported.
  const workspace = mkdtempSync(join(root,'.yz-studio-backup-'));
  const previous = join(workspace,'previous');
  const next = join(workspace,'next');
  if (action==='update') {
    mkdirSync(next);
    copyFileSync(studio,join(next,'index.html'),constants.COPYFILE_EXCL);
    writeFileSync(join(next,'project.json'),JSON.stringify({schema:1,mode:'offline',export:'manual',detected:marker.detected},null,2)+'\n',{flag:'wx'});
    writeFileSync(join(next,'START-HERE.txt'),'Open index.html in your browser. Previous installation and user files are in the backup folder.\n',{flag:'wx'});
  }
  checkInstall(target);
  renameSync(target,previous);
  if (action==='update') {
    try { renameSync(next,target); }
    catch { throw Error('Update interrupted. Preserve and inspect backup: '+workspace); }
  }
  return {...plan,backup:previous};
}
