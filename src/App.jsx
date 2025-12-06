import { CssBaseline, ThemeProvider, Container, Box, Card, Typography } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { theme } from './theme.js';
import { TaskProvider } from './context/TaskContext.jsx';
import TaskInput from './components/TaskInput.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TaskProvider>
        <Box
          sx={{
            minHeight: '90vh',

            bgcolor: 'background.default',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Container
            maxWidth="sm"
            sx={{
              py: { xs: 3, md: 6 },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Card
              elevation={4}
              sx={{
                width: '100%',
                p: { xs: 2, sm: 3 },
                bgcolor: '#ffffff',
                boxShadow: '0 18px 45px rgba(78,95,200,0.25)',
              }}
            >
              <Box
                sx={{
                  mb: 2.5,
                  textAlign: 'center',
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    mb: 0.5,
                    color: 'primary.main',
                  }}
                >
                  Менеджер задач
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  для твоей продуктивности.
                </Typography>
              </Box>

              <TaskInput />
              <TaskFilters />
              <TaskList />
            </Card>
          </Container>
        </Box>

        <ToastContainer
          position="bottom-right"
          autoClose={2500}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
