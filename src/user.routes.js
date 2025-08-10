
import { sendEmail } from './email.controller.js';
import { Router } from 'express';

const router = Router();

router.route('/email').post(sendEmail);

export default router;