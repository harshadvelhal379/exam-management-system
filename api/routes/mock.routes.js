// routes/mock.routes.js
router.post('/add', verifyToken, addMockAttempt);
router.get('/my', verifyToken, getMyMocks);
router.get('/admin/users', verifyAdmin, getAllUserPerformance);
