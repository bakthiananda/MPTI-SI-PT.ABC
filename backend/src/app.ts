import express, { type Express, type Request, type Response } from 'express';

const app: Express = express();
const port = 3000;

// ENDPOINTS:
//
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
// PATCH  /hirings/exams/results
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
//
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

app.get('/', (_: Request, res: Response) => {
    res.send('Hello MPTI');
});

app.listen(port, () => {
    console.log(`Sistem Informasi PT. ABC listening on port ${port}`)
});
