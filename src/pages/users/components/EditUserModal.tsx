import { useState, useEffect } from "react";
import { useAppDispatch } from "../../../store/hooks";
import { editUser } from "../../../store/slices/usersSlice";
import type { User } from "../../../types";
// ✅ USING GLOBAL UI COMPONENTS - Import reusable components
import { Modal, Button } from "../../../components/ui";

interface EditUserModalProps {
    user: User;
    isOpen: boolean;
    onClose: () => void;
}

export default function EditUserModal({ user, isOpen, onClose }: EditUserModalProps) {
    const dispatch = useAppDispatch();
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setName(user.name);
            setEmail(user.email);
        }
    }, [isOpen, user]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (!name.trim() || !email.trim()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const result = await dispatch(
                editUser({
                    id: user.id,
                    userData: {
                        name: name.trim(),
                        email: email.trim(),
                    },
                })
            );

            if (editUser.fulfilled.match(result)) {
                onClose();
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Edit User" size="md">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-black mb-1">Full Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-colors" placeholder="Enter full name" required />
                </div>

                <div>
                    <label className="block text-sm font-medium text-black mb-1">Email Address</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-colors" placeholder="Enter email address" required />
                </div>

                <div className="flex gap-3 pt-4">
                    <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
                        Cancel
                    </Button>
                    <Button type="submit" variant="primary" disabled={isSubmitting} loading={isSubmitting} className="flex-1">
                        {isSubmitting ? "Updating..." : "Update User"}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
