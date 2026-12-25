
jest.mock('../src/config/db', () => ({
    db: {
        execute: jest.fn()
    }
}));

const { db } = require('../src/config/db');
const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require('../src/controllers/taskController');

describe('Task Controller Unit Tests', () => {
    let req;
    let res;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            body: {},
            params: {}
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
    });

    test('should reject task creation without a title', async () => {
        req.body = { title: '   ' };

        await createTask(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            success: false,
            message: 'Task title is required.'
        });
        expect(db.execute).not.toHaveBeenCalled();
    });

    test('should create a task successfully', async () => {
        req.body = {
            title: 'Complete API Project',
            description: 'Finish the project',
            status: 'Pending',
            priority: 'High',
            due_date: '2027-01-10'
        };

        db.execute.mockResolvedValue([{ insertId: 10 }]);

        await createTask(req, res);

        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith({
            success: true,
            message: 'Task created successfully!',
            taskId: 10
        });
    });

    test('should return 404 when task does not exist', async () => {
        req.params.id = '999';

        db.execute.mockResolvedValue([[]]);

        await getTaskById(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({
            success: false,
            message: 'Task not found.'
        });
    });

    test('should update a task successfully', async () => {
        req.params.id = '1';
        req.body = {
            title: 'Updated Task',
            description: 'Updated description',
            status: 'Completed',
            priority: 'High',
            due_date: '2027-01-10'
        };

        db.execute.mockResolvedValue([{ affectedRows: 1 }]);

        await updateTask(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            success: true,
            message: 'Task updated successfully!'
        });
    });

    test('should delete a task successfully', async () => {
        req.params.id = '1';

        db.execute.mockResolvedValue([{ affectedRows: 1 }]);

        await deleteTask(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            success: true,
            message: 'Task deleted successfully!'
        });
    });

    test('should retrieve all tasks successfully', async () => {
    const mockTasks = [
        { id: 1, title: 'First Task' },
        { id: 2, title: 'Second Task' }
    ];

    db.execute.mockResolvedValue([mockTasks]);

    await getAllTasks(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
        success: true,
        count: 2,
        data: mockTasks
    });
});

test('should reject an invalid task status', async () => {
    req.body = {
        title: 'Test Task',
        status: 'Invalid Status'
    };

    await createTask(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(db.execute).not.toHaveBeenCalled();
});

test('should reject an invalid task priority', async () => {
    req.body = {
        title: 'Test Task',
        priority: 'Urgent'
    };

    await createTask(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(db.execute).not.toHaveBeenCalled();
});

test('should return 500 when database creation fails', async () => {
    req.body = {
        title: 'Test Task'
    };

    db.execute.mockRejectedValue(new Error('Database error'));

    await createTask(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
            success: false,
            message: 'Failed to create task.'
        })
    );
});

});
