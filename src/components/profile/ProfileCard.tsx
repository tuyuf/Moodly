// FILE: src/components/profile/ProfileCard.tsx
import { useAuthStore } from "../../store/useAuthStore";

export function ProfileCard() {
    const { user } = useAuthStore();

    const initials = user?.name
        ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : '👤';

    return (
        <div className="glass-panel-strong p-6 relative overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full bg-gradient-to-br from-purple-200/40 to-pink-200/30 blur-2xl" />

            <div className="relative flex items-center gap-4">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center text-2xl font-medium text-primary/70">
                    {initials}
                </div>

                <div className="flex-1">
                    <p className="font-medium text-primary">{user?.name || 'User'}</p>
                    <p className="text-sm text-secondary mt-0.5">{user?.email}</p>
                </div>
            </div>
        </div>
    );
}

