import { type Request, type Response } from 'express'
import * as models from '../models/index'

// Demo only: user input concatenated into a SQL query
export function demoLookup () {
  return async (req: Request, res: Response) => {
    const rows = await models.sequelize.query(`SELECT * FROM Users WHERE email = '${req.query.email}'`)
    res.json(rows)
  }
}