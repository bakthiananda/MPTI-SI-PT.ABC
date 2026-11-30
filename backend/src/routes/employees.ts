import express, { type Express, type Request, type Response, type NextFunction } from 'express';
import db from '../db.ts';

// ENDPOINTS:
// = Pegawai tetap
// GET    /employees
// GET    /employees/{employee-id}
// POST   /employees
// PUT    /employees/{employee-id}
// PATCH  /employees/{employee-id}
// GET    /employees/{employee-id}/promotions
// POST   /employees/{employee-id}/promotions
// PUT    /employees/{employee-id}/promotions
// PATCH  /employees/{employee-id}/promotions
//
// Satu pegawai mungkin memiliki sekian kandidiat pemecatan, tapi hanya satu yang berstatus terima
// GET    /employees/terminations
// GET    /employees/terminations/{termination-id}
// POST   /employees/terminations
// PUT    /employees/terminations/{termination-id}
// POST   /employees/terminate

const router = express.Router();

// Active employee
router.get('/{:id}', (req: Request, res: Response, next: NextFunction) => {});
router.post('/', (req: Request, res: Response, next: NextFunction) => {});
router.put('/:id', (req: Request, res: Response, next: NextFunction) => {});
router.patch('/:id', (req: Request, res: Response, next: NextFunction) => {});
router.get('/:id/promotions', (req: Request, res: Response, next: NextFunction) => {});
router.post('/:id/promotions', (req: Request, res: Response, next: NextFunction) => {});
router.put('/:id/promotions', (req: Request, res: Response, next: NextFunction) => {});
router.patch('/:id/promotions', (req: Request, res: Response, next: NextFunction) => {});

// Termination sequence
router.get('/terminations{/:id}', (req: Request, res: Response, next: NextFunction) => {});
router.post('/terminations', (req: Request, res: Response, next: NextFunction) => {});
router.put('/terminations/:id', (req: Request, res: Response, next: NextFunction) => {});
router.post('/terminate', (req: Request, res: Response, next: NextFunction) => {});

export default router;
