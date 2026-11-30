import express, { type Express, type Request, type Response, type NextFunction } from 'express';
import db from '../db.ts';
import * as schema from '../db/schema.ts';
import { eq } from 'drizzle-orm';

// ENDPOINTS
// = Lowongan kerja
// GET    /hirings/applications
// GET    /hirings/applications/{application-id}
// POST   /hirings/applications
// PUT    /hirings/applications/{application-id}
// PATCH  /hirings/applications/{application-id}
// DELETE /hirings/applications/{application-id}
// GET    /hirings/applications/{application-id}/extras
// POST   /hirings/applications/{application-id}/extras
// PUT    /hirings/applications/{application-id}/extras
// DELETE /hirings/applications/{application-id}/extras
//
// = Psikotes
// POST   /hirings/exams/credentials/generate
// GET    /hirings/exams/credentials
// GET    /hirings/exams/credentials/{application-id}
// POST   /hirings/exams/results
// -- Untuk verifikasi hasil ujian
// PATCH  /hirings/exams/results/{application-id}
// GET    /hirings/exams/results
// GET    /hirings/exams/results/{application-id}
//
// = Wawancara
// GET    /hirings/interviews
// GET    /hirings/interviews/{interview-id}
// POST   /hirings/interviews
// PUT    /hirings/interviews/{interview-id}
// PATCH  /hirings/interviews/{interview-id}
// GET    /hirings/interviews/{interview-id}/results
// GET    /hirings/interviews/{interview-id}/results/{result-id}
// POST   /hirings/interviews/{interview-id}/results
// PUT    /hirings/interviews/{interview-id}/results/{result-id}

const router = express.Router();

// Applications
router.get('/applications{/:id}', (req: Request, res: Response) => {
    const id = req.params.id[0] ?? "none";

    if (id === "none") {
        const results = db.select().from(schema.candidates).all();
        res.send(results);
        return;
    }
    else {
        const results = db
            .select()
            .from(schema.candidates)
            .where(eq(schema.candidates.nik, id))
            .limit(1)
            .all();

        if (results.length !== 1) {
            res.status(404).send('Employee Application Not Found');
            return;
        }
        res.send(results[0]);
        return;
    }
});

router.post('/applications', (req: Request, res: Response) => {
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
router.post('/exams/credentials/generate', (req: Request, res: Response, next: NextFunction) => { });
router.get('/exams/credentials/{:id}', (req: Request, res: Response, next: NextFunction) => { });
router.post('/exams/results', (req: Request, res: Response, next: NextFunction) => { });
router.patch('/exams/results/:id', (req: Request, res: Response, next: NextFunction) => { });
router.get('/exams/results/{:id}', (req: Request, res: Response, next: NextFunction) => { });

// Interviews
router.get('/interviews/{:id}', (req: Request, res: Response, next: NextFunction) => { });
router.post('/interviews', (req: Request, res: Response, next: NextFunction) => { });
router.put('/interviews/:id', (req: Request, res: Response, next: NextFunction) => { });
router.patch('/interviews/:id', (req: Request, res: Response, next: NextFunction) => { });
router.get('/interviews/:id/results', (req: Request, res: Response, next: NextFunction) => { });
router.post('/interviews/:id/results', (req: Request, res: Response, next: NextFunction) => { });
router.put('/interviews/:id/results', (req: Request, res: Response, next: NextFunction) => { });

export default router;
