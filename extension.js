const vscode = require('vscode');
const { exec } = require('child_process');

function activate(context) {
  const statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Left,
    0
  );

  statusBarItem.text = '$(folder) Finder';
  statusBarItem.tooltip = '現在のフォルダをFinderで開く';
  statusBarItem.command = 'open-finder.openInFinder';
  statusBarItem.show();

  const command = vscode.commands.registerCommand('open-finder.openInFinder', () => {
    const folders = vscode.workspace.workspaceFolders;
    const cwd = folders && folders.length > 0 ? folders[0].uri.fsPath : undefined;
    exec('open .', { cwd }, (err) => {
      if (err) {
        vscode.window.showErrorMessage(`Finderを開けませんでした: ${err.message}`);
      }
    });
  });

  context.subscriptions.push(statusBarItem, command);
}

function deactivate() {}

module.exports = { activate, deactivate };
