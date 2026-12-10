import { closeSync, constants, openSync } from 'fs';
import { isatty } from 'tty';

// When Node.js exits, it writes back the terminal attributes that stdin and
// stderr had when it started (ResetStdio in src/node.cc), whether or not it
// changed them. When scanner output is piped into less, less puts the
// terminal into raw mode once it reads the first output, and when scanner
// exits Node puts it back into cooked mode under less's feet, so less stops
// responding to keys until Enter is pressed.
// See https://github.com/nodejs/node/issues/66440.
//
// Node 27 only restores the attributes if the process changed them
// (https://github.com/nodejs/node/pull/66753). Until the binaries are built
// on a Node with that change, this works around it: Node skips a descriptor
// that no longer refers to the file it saw at startup, so on exit we reopen
// stdin and stderr on /dev/tty. That is the same terminal under a different
// device node, so stderr keeps working for any exit handler that runs later.
//
// Raw mode set with setRawMode() (e.g. by inquirer prompts) is still undone:
// libuv restores it separately, through its own descriptor. The workaround
// only applies when stdout isn't a terminal, which is when another program,
// such as a pager, is likely to be sharing the terminal with us.
function reopenOnTty(fd: number, flags: number): void {
  if (!isatty(fd)) return;
  let tty: number;
  try {
    tty = openSync('/dev/tty', flags);
  } catch {
    return; // no controlling terminal; leave the descriptor alone
  }
  closeSync(fd);
  // open() returns the lowest free descriptor, i.e. the one just closed.
  const reopened = openSync('/dev/tty', flags);
  if (reopened !== fd) closeSync(reopened);
  closeSync(tty);
}

if (process.platform !== 'win32' && !isatty(1)) {
  process.on('exit', () => {
    try {
      reopenOnTty(0, constants.O_RDONLY);
      reopenOnTty(2, constants.O_WRONLY);
    } catch {
      // Best effort; at worst the terminal gets reset as it would anyway.
    }
  });
}
