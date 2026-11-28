import express, { type Express, type Request, type Response, type NextFunction } from 'express';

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
