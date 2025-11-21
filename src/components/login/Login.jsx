import { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Label } from '../ui/Label';
import { BookOpen, Moon, Sun } from 'lucide-react';



function Login({ onLogin, isDarkMode, toggleDarkMode }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('admin');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(selectedRole);
    onLogin();
  };

  const roles = [
    { value: 'admin', label: 'Admin', description: 'Full system access' },
    { value: 'librarian', label: 'Librarian', description: 'Manage books & members' },
    { value: 'member', label: 'Member', description: 'Browse & borrow books' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4 transition-colors">
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4"
        onClick={toggleDarkMode}
      >
        {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>
      
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 transition-colors">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-gray-900 dark:text-white text-center text-red">Library Management System</h1>
            <p className="text-gray-500 dark:text-gray-400 text-center mt-2">Manage books effortlessly</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* <div>
              <Label className="text-gray-700 dark:text-gray-300 mb-3 block">Select Role</Label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((role) => (
                  <button
                    key={role.value}
                    type="button"
                    onClick={() => setSelectedRole(role.value)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedRole === role.value
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <p className={`text-center mb-1 ${
                      selectedRole === role.value
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-gray-900 dark:text-white'
                    }`}>
                      {role.label}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400">{role.description}</p>
                  </button>
                ))}
              </div>
            </div> */}

            <div>
              <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                required
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-gray-700 dark:text-gray-300">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                required
              />
            </div>

            <button className="text-blue-600 dark:text-blue-400 hover:underline block">
              Forgot password?
            </button>

            {/* <Button type="submit" className="w-full bg-blue-600 text-white hover:bg-blue-700">
              Login 
              as {roles.find(r => r.value === selectedRole)?.label
              }
            </Button> */}

             <Button type="submit" className="w-full bg-blue-600 text-white hover:bg-blue-700">
              Login
            </Button>
          </form>

          {/* <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">or</span>
              </div>
            </div>
          </div>

          <p className="text-center mt-6 text-gray-600 dark:text-gray-400">
            Don't have an account?{' '}
            <button className="text-blue-600 dark:text-blue-400 hover:underline">
              Register
            </button>
          </p> */}
        </div>
      </div>
    </div>
  );
}

export default Login;