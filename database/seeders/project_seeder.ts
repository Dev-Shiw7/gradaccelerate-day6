import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Project from '#models/project'
import { DateTime } from 'luxon'

export default class ProjectSeeder extends BaseSeeder {
  public async run() {
    await Project.createMany([
      {
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      },
      {
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      },
    ])
  }
}
