import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

import { auth, db } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

interface SignupPageProps {
  onSignupSuccess: () => void;
  onShowLogin: () => void;
}

export function SignupPage({ onSignupSuccess, onShowLogin }: SignupPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("member");
  const [shgGroup, setShgGroup] = useState("");
  const [adminGroupMode, setAdminGroupMode] = useState<"new" | "existing">("existing");
  const [newGroupDetails, setNewGroupDetails] = useState("");

  const [error, setError] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      // 1) Create user auth account
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      const userId = userCred.user.uid;

      // Determine group name
      const groupName =
        role === "member"
          ? shgGroup
          : adminGroupMode === "existing"
          ? shgGroup
          : newGroupDetails;

      // 2) If admin creating new group → add group record
      if (role === "admin" && adminGroupMode === "new") {
        await setDoc(doc(db, "shgGroups", groupName), {
          groupName,
          createdBy: userId,
          createdAt: new Date(),
        });
      }

      // 3) Store user profile
      await setDoc(doc(db, "users", userId), {
        name,
        email,
        role,
        shgGroup: groupName
      });

      onSignupSuccess();
    } catch (err: any) {
      console.log(err.code);
      setError("Signup failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Create Account</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">
            {error && <p className="text-red-600 text-sm">{error}</p>}

            <div>
              <Label>Name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div>
              <Label>Email</Label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div>
              <Label>Password</Label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <div>
              <Label>Role</Label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full border rounded p-2"
              >
                <option value="member">Member</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {/* Conditional UI Section */}
            {role === "member" && (
              <div>
                <Label>SHG Group Name</Label>
                <Input value={shgGroup} onChange={(e) => setShgGroup(e.target.value)} required />
              </div>
            )}

            {role === "admin" && (
              <div className="space-y-3">
                <Label>SHG Group</Label>
                <select
                  value={adminGroupMode}
                  onChange={(e) => setAdminGroupMode(e.target.value as any)}
                  className="w-full border rounded p-2"
                >
                  <option value="existing">Join Existing Group</option>
                  <option value="new">Create New Group</option>
                </select>

                {adminGroupMode === "existing" ? (
                  <Input
                    placeholder="Enter existing SHG group name"
                    value={shgGroup}
                    onChange={(e) => setShgGroup(e.target.value)}
                    required
                  />
                ) : (
                  <Input
                    placeholder="New SHG Group Name"
                    value={newGroupDetails}
                    onChange={(e) => setNewGroupDetails(e.target.value)}
                    required
                  />
                )}
              </div>
            )}

            <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white">
              Register
            </Button>

            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <button className="text-teal-600 hover:underline" onClick={onShowLogin}>
                Login
              </button>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
