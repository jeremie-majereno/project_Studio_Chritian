import { useState, useEffect } from "react";
import { api } from "@/lib/api";

type ApiAdminUser = { id: string; name?: string; email: string; role: string };

const roleStyle: Record<string, { bg: string; color: string }> = {
  admin: { bg: "rgba(201,168,76,0.15)", color: "#C9A84C" },
  super_admin: { bg: "rgba(201,168,76,0.15)", color: "#C9A84C" },
  editor: { bg: "rgba(101,147,125,0.12)", color: "#65937D" },
  viewer: { bg: "rgba(13,13,13,0.08)", color: "#7A7570" },
};

export default function UserManager() {
  const [users, setUsers] = useState<ApiAdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "" });
  const [createError, setCreateError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const data = await api.getAdminUsers();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const createUser = async () => {
    if (!newUser.name.trim() || !newUser.email.trim() || !newUser.password.trim()) {
      setCreateError("Name, email, and password are required.");
      return;
    }
    if (newUser.password.length < 6) {
      setCreateError("Password must be at least 6 characters.");
      return;
    }
    setCreateError("");
    try {
      const created = await api.createAdminUser({
        name: newUser.name.trim(),
        email: newUser.email.trim(),
        password: newUser.password.trim(),
      });
      setUsers((prev) => [...prev, created]);
      setNewUser({ name: "", email: "", password: "" });
      setShowCreate(false);
    } catch (err: any) {
      setCreateError(err.message || "Failed to create user.");
    }
  };

  const deleteUser = async (id: string) => {
    try {
      await api.deleteAdminUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-normal text-xl" style={{ color: "#0D0D0D" }}>
            User Management
          </h2>
          <p className="font-body text-xs font-light mt-1" style={{ color: "#7A7570" }}>
            {users.length} administrator{users.length !== 1 ? "s" : ""} registered
          </p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="btn-gold text-xs py-2 px-4">
          <i className="ri-user-add-line mr-1" />
          Add User
        </button>
      </div>

      {/* Create user form */}
      {showCreate && (
        <div className="rounded-lg p-5" style={{ backgroundColor: "#F5F0E8" }}>
          <h3 className="font-body text-sm font-semibold mb-4" style={{ color: "#0D0D0D" }}>
            Add New Administrator
          </h3>
          {createError && (
            <p className="font-body text-xs mb-3" style={{ color: "#B85450" }}>{createError}</p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Name
              </label>
              <input
                type="text"
                value={newUser.name}
                onChange={(e) => setNewUser((p) => ({ ...p, name: e.target.value }))}
                className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                placeholder="Admin Name"
              />
            </div>
            <div>
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Email
              </label>
              <input
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser((p) => ({ ...p, email: e.target.value }))}
                className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                placeholder="email@nastia.studio"
              />
            </div>
            <div>
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Password
              </label>
              <input
                type="password"
                value={newUser.password}
                onChange={(e) => setNewUser((p) => ({ ...p, password: e.target.value }))}
                className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                placeholder="Min. 6 characters"
              />
            </div>
          </div>
          <div className="flex justify-end mt-4 gap-2">
            <button
              onClick={() => {
                setShowCreate(false);
                setCreateError("");
                setNewUser({ name: "", email: "", password: "" });
              }}
              className="font-body text-xs px-4 py-2 rounded-md focus-ring transition-colors hover:bg-gray-100"
              style={{ color: "#7A7570" }}
            >
              Cancel
            </button>
            <button onClick={createUser} className="btn-gold text-xs py-2 px-4">
              Create User
            </button>
          </div>
        </div>
      )}

      {/* Users table */}
      <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "#EDEAE4" }}>
        <table className="w-full text-left">
          <thead>
            <tr style={{ backgroundColor: "#F5F0E8" }}>
              <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Name</th>
              <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Email</th>
              <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Role</th>
              <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center font-body text-sm" style={{ color: "#7A7570" }}>
                  <i className="ri-loader-4-line animate-spin mr-2" />Loading...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center font-body text-sm" style={{ color: "#7A7570" }}>
                  No admin users found. Make sure the backend is running.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="border-t" style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}>
                  <td className="px-4 py-3">
                    <p className="font-body text-sm font-semibold" style={{ color: "#0D0D0D" }}>{user.name || "—"}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-body text-sm" style={{ color: "#7A7570" }}>{user.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="font-body text-xs px-2 py-1 rounded-full capitalize"
                      style={{
                        backgroundColor: roleStyle[user.role.toLowerCase()]?.bg || "#EDEAE4",
                        color: roleStyle[user.role.toLowerCase()]?.color || "#7A7570",
                      }}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => deleteUser(user.id)}
                      className="w-8 h-8 flex items-center justify-center rounded focus-ring transition-colors hover:bg-red-50"
                      title="Remove user"
                    >
                      <i className="ri-delete-bin-line" style={{ color: "#B85450", fontSize: "14px" }} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}