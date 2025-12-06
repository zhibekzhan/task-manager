import { Paper, ToggleButtonGroup, ToggleButton, Typography, Box } from '@mui/material';
import { useTasks } from '../context/TaskContext.jsx';

const TaskFilters = () => {
  const { filter, setFilter, tasks } = useTasks();

  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  const handleChange = (_, newFilter) => {
    if (newFilter !== null) {
      setFilter(newFilter);
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 1.5, sm: 2 },
        mb: 2,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 1.5,
        alignItems: { xs: 'stretch', sm: 'center' },
        justifyContent: 'space-between',
        borderRadius: 3,
      }}
    >
      <Box>
        <Typography variant="body2" color="text.secondary">
          Активные: {activeCount} Выполненные: {completedCount}
        </Typography>
      </Box>

      <ToggleButtonGroup
        value={filter}
        exclusive
        onChange={handleChange}
        size="small"
        sx={{
          alignSelf: { xs: 'stretch', sm: 'center' },
          '& .MuiToggleButton-root': {
            textTransform: 'none',
            fontSize: 14,
            px: 2,
            '&.Mui-selected': {
              bgcolor: 'primary.main',
              color: '#fff',
              '&:hover': {
                bgcolor: 'primary.dark',
              },
            },
          },
        }}
      >
        <ToggleButton value="all">Все</ToggleButton>
        <ToggleButton value="active">Активные</ToggleButton>
        <ToggleButton value="completed">Выполненные</ToggleButton>
      </ToggleButtonGroup>
    </Paper>
  );
};

export default TaskFilters;
