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
  };

  const roles = [
    { value: 'admin', label: 'Admin', description: 'Full system access' },
    { value: 'librarian', label: 'Librarian', description: 'Manage books & members' },
    { value: 'member', label: 'Member', description: 'Browse & borrow books' },
  ];

  return (
   <div className="min-h-screen bg-background flex items-center justify-center p-4">

  <Button
    variant="ghost"
    size="icon"
    className="absolute top-4 right-4 text-muted-foreground hover:text-primary"
    onClick={toggleDarkMode}
  >
    {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
  </Button>

  <div className="w-full max-w-md">
    <div className="bg-card border border-border rounded-xl shadow-lg p-8">

      {/* Logo & Heading */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-4 bg-primary">
          <BookOpen className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="text-foreground text-center">Library Management System</h1>
        <p className="text-muted-foreground text-center mt-2">Manage books effortlessly</p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-4">

        {/* ROLE SELECT */}
        <div>
          <Label className="text-foreground mb-3 block">Select Role</Label>
          <div className="grid grid-cols-3 gap-3">

            {roles.map((role) => (
              <button
                key={role.value}
                type="button"
                onClick={() => setSelectedRole(role.value)}
                className={`
                  p-3 rounded-lg border transition-all text-sm
                  ${selectedRole === role.value
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-secondary hover:bg-accent text-foreground"
                  }
                `}
              >
                <p className="font-medium mb-1">{role.label}</p>
                {/* <p className="text-muted-foreground text-xs">{role.description}</p> */}
              </button>
            ))}

          </div>
        </div>

        {/* EMAIL */}
        <div>
          <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 bg-input-background border-border"
            required
          />
        </div>

        {/* PASSWORD */}
        <div>
          <Label htmlFor="password" className="text-gray-700 dark:text-gray-300">Password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 bg-input-background border-border"
            required
          />
        </div>

        <button className="text-primary hover:underline text-sm">
          Forgot password?
        </button>

        <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
          Login as {roles.find(r => r.value === selectedRole)?.label}
        </Button>
      </form>

      {/* OR DIVIDER */}
      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 bg-card text-muted-foreground">or</span>
          </div>
        </div>
      </div>

      <p className="text-center mt-6 text-muted-foreground text-sm">
        Don't have an account?{" "}
        <button className="text-primary hover:underline">Register</button>
      </p>

    </div>
  </div>
</div>

  );
}

export default Login;