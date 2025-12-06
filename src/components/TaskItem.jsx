import {
  ListItem,
  ListItemIcon,
  Checkbox,
  ListItemText,
  IconButton,
  Tooltip,
  Typography,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useTasks } from '../context/TaskContext.jsx';
import { toast } from 'react-toastify';

const formatDate = (iso) => {
  try {
    const d = new Date(iso);
    return d.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
};

const TaskItem = ({ task }) => {
  const { toggleTask, deleteTask } = useTasks();

  const handleToggle = () => {
    toggleTask(task.id);
  };

  const handleDelete = () => {
    deleteTask(task.id);
    toast.info('Задача удалена');
  };

  return (
    <ListItem
      secondaryAction={
        <Tooltip title="Удалить" sx={{color: 'background.paper'}}>
          <IconButton edge="end" onClick={handleDelete}>
            <DeleteOutlineIcon />
          </IconButton>
        </Tooltip>
      }
      sx={{
        borderRadius: 0.9,
        mb: 0.5,
        bgcolor: task.completed ? 'primary.secondary': 'primary.main',
      }}
    >
      <ListItemIcon>
        <Checkbox
          edge="start"
          checked={task.completed}
          tabIndex={-1}
          disableRipple
          onChange={handleToggle}
          sx={{
            color: 'background.paper',
            '&.Mui-checked': {
              color: 'background.paper',
            },
          }}
        />
      </ListItemIcon>
      <ListItemText
      sx={{ color: 'background.paper' }}
        primary={task.title}
        secondary={
          task.createdAt && (
            <>
             <Typography variant="caption" sx={{ color: 'background.paper' }}>
              {`Создано: ${formatDate(task.createdAt)}`}
              </Typography>
            </>
          )
        }
        primaryTypographyProps={{
          sx: {
            textDecoration: task.completed ? 'line-through' : 'none',
            color: task.completed ? 'background.paper' : 'background.paper',
          },
        }}
      />
    </ListItem>
  );
};

export default TaskItem;
