import express, { type Express, type Request, type Response, type NextFunction } from 'express';
import hirings from './routes/hirings.ts';
import employees from './routes/employees.ts';

const app: Express = express();
const port = 3000;

app.use('/hirings', hirings);
app.use('/employees', employees);

app.get('/', (_req: Request, res: Response, _next: NextFunction) => {
    res.send('Hello MPTI');
});

app.listen(port, () => {
    console.log(`Sistem Informasi PT. ABC listening on port ${port}`)
});
