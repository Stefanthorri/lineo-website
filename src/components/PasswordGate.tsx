import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock } from "lucide-react";

const PASSWORD = "sol67";
const KEY = "lineo-auth";

export const PasswordGate = ({ children }: { children: React.ReactNode }) => {
  //const [ok, setOk] = useState(() => sessionStorage.getItem(KEY) === "1");
  const [ok, setOk] = useState(true);
  const [val, setVal] = useState("");
  const [err, setErr] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (val === PASSWORD) {
      sessionStorage.setItem(KEY, "1");
      setOk(true);
    } else {
      setErr("Incorrect password. Please try again.");
    }
  };

  if (ok) return <>{children}</>;

  return (
    <div className="min-h-screen bg-hero flex items-center justify-center px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-md bg-card rounded-2xl shadow-card p-8 space-y-6"
      >
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
            <Lock className="w-6 h-6 text-accent" />
          </div>
          <h1 className="text-2xl font-semibold">Lineo</h1>
          <p className="text-sm text-muted-foreground">
            Clean living, free living.<br />
            Enter the password to view this preview.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="pw">Password</Label>
          <Input
            id="pw"
            type="password"
            value={val}
            onChange={(e) => {
              setVal(e.target.value);
              setErr("");
            }}
            autoFocus
          />
          {err && <p className="text-sm text-destructive">{err}</p>}
        </div>
        <Button type="submit" className="w-full" size="lg">
          Enter site
        </Button>
      </form>
    </div>
  );
};
