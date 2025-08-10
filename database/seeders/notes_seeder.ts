import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Note from '#models/note'

export default class NotesSeeder extends BaseSeeder {
  async run() {
    await Note.createMany([
      {
        title: 'First Note',
        content: 'This is the very first note in the system.',
      },
      {
        title: 'Second Note',
        content: 'A second note for testing seeders in AdonisJS.',
      },
      {
        title: 'Third Note',
        content: 'Adding more dummy data for development.',
      },
    ])
  }
}
