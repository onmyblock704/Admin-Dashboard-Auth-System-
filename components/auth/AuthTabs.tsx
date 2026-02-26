"use client";

import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const AuthTabs = () => {
  return (
    <div className="w-full max-w-md mx-auto mt-10 p-6 bg-white dark:bg-slate-900 rounded-md shadow-md">
      <Tabs defaultValue="login" className="w-full">
        {/* Tab Buttons */}
        <TabsList className="grid w-full grid-cols-2 mb-6 bg-slate-100 dark:bg-slate-800 rounded-md p-1">
          <TabsTrigger value="login" className="rounded-md">
            Login
          </TabsTrigger>
          <TabsTrigger value="register" className="rounded-md">
            Register
          </TabsTrigger>
        </TabsList>

        {/* Tab Panels */}
        <TabsContent value="login">
          <LoginForm />
        </TabsContent>
        <TabsContent value="register">
          <RegisterForm />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AuthTabs;

