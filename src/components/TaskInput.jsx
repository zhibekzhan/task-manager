import { useState } from 'react';
import { Box, TextField, Button, Paper } from '@mui/material';
import { useTasks } from '../context/TaskContext.jsx';
import { toast } from 'react-toastify';

const TaskInput = () => {
  const [value, setValue] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) {
      toast.error('Введите название задачи');
      return;
    }
    addTask(value);
    toast.success('Задача добавлена!');
    setValue('');
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      elevation={0}
      sx={{
        p: { xs: 1.5, sm: 2 },
        mb: 2,
        display: 'flex',
        gap: 1,
        alignItems: 'center',
        bgcolor: 'background.paper',
        borderRadius: 3,
      }}
    >
      <TextField
        fullWidth
        size="small"
        variant="outlined"
        label="Новая задача"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <Button
        type="submit"
        variant="contained"
        sx={{
          px: { xs: 2, sm: 3 },
          whiteSpace: 'nowrap',
        }}
      >
        Добавить
      </Button>
    </Paper>
  );
};

export default TaskInput;
