const chalk = require('chalk')
const yargs = require('yargs/yargs')
const { hideBin } = require('yargs/helpers')
const notes = require('./notes.js')

const argv = yargs(hideBin(process.argv))
  .version('1.1.0')

// ADD
argv.command({
    command: 'add',
    describe: 'Add a new note',
    builder: {
        title: { demandOption: true, type: 'string' },
        body: { demandOption: true, type: 'string' }
    },
    handler(argv) {
        notes.addNote(argv.title, argv.body)
    }
})

// REMOVE
argv.command({
    command: 'remove',
    describe: 'Remove a note',
    builder: {
        title: { demandOption: true, type: 'string' }
    },
    handler(argv) {
        notes.removeNote(argv.title)
    }
})

// REMOVE ALL
argv.command({
    command: 'remove-all',
    describe: 'Remove all notes',
    handler() {
        notes.removeAllNotes()
    }
})

// LIST
argv.command({
    command: 'list',
    describe: 'List all notes',
    handler() {
        notes.listNotes()
    }
})

// READ
argv.command({
    command: 'read',
    describe: 'Read a note',
    builder: {
        title: { demandOption: true, type: 'string' }
    },
    handler(argv) {
        notes.readNote(argv.title)
    }
})

// EDIT
argv.command({
    command: 'edit',
    describe: 'Edit a note',
    builder: {
        title: { demandOption: true, type: 'string' },
        body: { demandOption: true, type: 'string' }
    },
    handler(argv) {
        notes.editNote(argv.title, argv.body)
    }
})

argv.parse()
