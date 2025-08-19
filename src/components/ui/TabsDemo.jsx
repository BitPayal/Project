import React from "react";
import Tabs from "@/Component/Tabs";
import Card from "@/Component/Card";

export default function TabsDemo() {
  return (
    <Card title="Tabs" className="gap-6">
      <Tabs defaultValue="account">
        <Tabs variant="list">
          <Tabs variant="trigger" value="account">Account</Tabs>
          <Tabs variant="trigger" value="password">Password</Tabs>
          <Tabs variant="trigger" value="settings">Settings</Tabs>
        </Tabs>

        <Tabs variant="content" value="account">
          <div className="p-4 border rounded-md">Manage your account settings.</div>
        </Tabs>

        <Tabs variant="content" value="password">
          <div className="p-4 border rounded-md">Change your password securely.</div>
        </Tabs>

        <Tabs variant="content" value="settings">
          <div className="p-4 border rounded-md">Adjust your application preferences.</div>
        </Tabs>
      </Tabs>
    </Card>
  );
}
