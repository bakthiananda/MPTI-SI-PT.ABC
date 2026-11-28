import express, { type Express, type Request, type Response, type NextFunction } from 'express';

const router = express.Router();

// Applications
router.get('/applications{/:id}', (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id ?? "none";
    console.log(`ID is ${id}`);
    res.send('Hi');
    //
});

router.post('/applications', (req: Request, res: Response, next: NextFunction) => {
    //
})

router.put('/applications/:id', (req: Request, res: Response, next: NextFunction) => {
    //
});

router.patch('/applications/:id', (req: Request, res: Response, next: NextFunction) => {
    //
});

router.delete('/applications/:id', (req: Request, res: Response, next: NextFunction) => {
    //
});

router.get('/applications/:id/extras', (req: Request, res: Response, next: NextFunction) => { });
router.post('/applications/:id/extras', (req: Request, res: Response, next: NextFunction) => { });
router.put('/applications/:id/extras', (req: Request, res: Response, next: NextFunction) => { });
router.delete('/applications/:id/extras', (req: Request, res: Response, next: NextFunction) => { });

// Exams
router.post('/exams/credentials/generate', (req: Request, res: Response, next: NextFunction) => {});
router.get('/exams/credentials/{:id}', (req: Request, res: Response, next: NextFunction) => {});
router.post('/exams/results', (req: Request, res: Response, next: NextFunction) => {});
router.patch('/exams/results/:id', (req: Request, res: Response, next: NextFunction) => {});
router.get('/exams/results/{:id}', (req: Request, res: Response, next: NextFunction) => {});

// Interviews
router.get('/interviews/{:id}', (req: Request, res: Response, next: NextFunction) => {});
router.post('/interviews', (req: Request, res: Response, next: NextFunction) => {});
router.put('/interviews/:id', (req: Request, res: Response, next: NextFunction) => {});
router.patch('/interviews/:id', (req: Request, res: Response, next: NextFunction) => {});
router.get('/interviews/:id/results', (req: Request, res: Response, next: NextFunction) => {});
router.post('/interviews/:id/results', (req: Request, res: Response, next: NextFunction) => {});
router.put('/interviews/:id/results', (req: Request, res: Response, next: NextFunction) => {});

export default router;
