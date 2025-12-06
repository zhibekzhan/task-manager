import { Paper, List, Typography, Box } from '@mui/material';
import { useTasks } from '../context/TaskContext.jsx';
import TaskItem from './TaskItem.jsx';

const TaskList = () => {
  const { filteredTasks, filter } = useTasks();

  const isEmpty = filteredTasks.length === 0;

  const noDataMsg = () => {
    switch (filter) {
      case 'active':
        return 'Нет активных задач';
      case 'completed':
        return 'Нет выполненных задач';
      default:
        return 'Пока нет задач';
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 1, sm: 1.5 },
        minHeight: 120,
        borderRadius: 3,
        overflowY: 'auto',
      }}
    >
      {isEmpty ? (
        <Box
          sx={{
            p: 3,
            textAlign: 'center',
          }}
        >
          <Typography variant="body1" color="text.secondary">
            {noDataMsg()}
          </Typography>
        </Box>
      ) : (
        <List disablePadding>
          {filteredTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </List>
      )}
    </Paper>
  );
};

export default TaskList;
