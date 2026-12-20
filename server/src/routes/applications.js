import { Router } from 'express';
import { listApplications, getApplication, createApplication, updateApplication, deleteApplication, validateId } from '../controllers/applications.js';
import { validateApplication } from '../middleware/validateApplication.js';

const router = Router();
router.route('/')
  .get(listApplications)
  .post(validateApplication, createApplication);
router.route('/:id')
  .all(validateId)
  .get(getApplication)
  .patch(validateApplication, updateApplication)
  .delete(deleteApplication);
export default router;
