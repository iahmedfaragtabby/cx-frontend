import { useMemo, useState } from "react";
import { useAppDispatch } from "../../../store/hooks";
import { addUser } from "../../../store/slices/usersSlice";
// ✅ USING GLOBAL UI COMPONENTS - Import reusable components
import { Card, Button } from "../../../components/ui";

export default function AddUserForm() {
    const dispatch = useAppDispatch();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const trimmedName = useMemo(() => name.trim(), [name]);
    const trimmedEmail = useMemo(() => email.trim(), [email]);

    async function onAdd(e: React.FormEvent) {
        e.preventDefault();
        if (!trimmedName || !trimmedEmail) {
            return;
        }

        const result = await dispatch(addUser({ name: trimmedName, email: trimmedEmail }));
        if (addUser.fulfilled.match(result)) {
            setName("");
            setEmail("");
        }
    }

    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-black mb-4">Add New User</h2>
            <form onSubmit={onAdd} className="grid gap-4 sm:grid-cols-3">
                <div>
                    <input className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-colors placeholder-gray-400" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                    <input className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-colors placeholder-gray-400" placeholder="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <Button type="submit" variant="primary">
                    Add User
                </Button>
            </form>
        </div>
    );
}
