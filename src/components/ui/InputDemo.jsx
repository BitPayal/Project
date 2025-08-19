import React, { useState } from "react";
import { User, BookLock, Mail } from "iconoir-react";
import Input from "@/Component/Input";
import Card from "@/Component/Card";

function InputDemo() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <Card className="gap-6" title="Inputs">
      <Input
        label="Username"
        name="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter your username"
        leftIcon={<User />}
        helperText="This will be visible publicly"
      />

      <Input
        label="Email"
        name="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        leftIcon={<Mail />}
        error={!email.includes("@") && email.length > 0 ? "Invalid email" : ""}
      />

      <Input
        label="Password"
        name="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        leftIcon={<BookLock />}
        size="lg"
        helperText="Must be at least 8 characters"
      />
    </Card>
  );
}

export default InputDemo;
