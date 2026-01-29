import express from 'express';
import {
  getAllMobiles,
  getMobile,
  createMobile,
  updateMobile,
  deleteMobile
} from '../controllers/mobileController.js';

const router = express.Router();

router.get('/', getAllMobiles);
router.get('/:id', getMobile);
router.post('/', createMobile);
router.put('/:id', updateMobile);
router.delete('/:id', deleteMobile);

export default router;
