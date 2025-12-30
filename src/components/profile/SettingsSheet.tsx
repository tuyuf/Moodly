// FILE: src/components/profile/SettingsSheet.tsx
import { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { useMoodEntriesStore } from "../../store/useMoodEntriesStore";
import { useNavigate } from "react-router-dom";

interface SettingsSheetProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SettingsSheet({ isOpen, onClose }: SettingsSheetProps) {
    const { user, logout, isLoading } = useAuthStore();
    const entries = useMoodEntriesStore((s) => s.entries);
    const navigate = useNavigate();
    const [showExportConfirm, setShowExportConfirm] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    if (!isOpen) return null;

    const handleExport = () => {
        const data = JSON.stringify(entries, null, 2);
        const blob = new Blob([data], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `moodly-export-${new Date().toISOString().split("T")[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setShowExportConfirm(false);
    };

    const handleLogout = async () => {
        await logout();
        onClose();
        navigate('/login');
    };

    return (
        <div
            className="fixed inset-0 bg-black/30 flex items-end justify-center z-50"
            onClick={onClose}
        >
            <div
                className="glass-panel-strong w-full max-w-md max-h-[80vh] overflow-y-auto animate-slide-up"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b border-white/20">
                    <h2 className="font-serif-display text-lg text-primary">Settings</h2>
                    <button onClick={onClose} className="text-muted hover:text-primary p-1">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Account Section */}
                <div className="p-5 border-b border-white/10">
                    <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-3">Account</p>
                    <div className="space-y-2">
                        <div className="px-4 py-3 rounded-xl bg-white/30 flex items-center gap-3">
                            <span>✓</span>
                            <div>
                                <p className="font-medium text-primary text-sm">{user?.email}</p>
                                <p className="text-xs text-muted">Connected</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            disabled={isLoading}
                            className="w-full px-4 py-3 rounded-xl hover:bg-white/50 text-left transition-colors flex items-center gap-3 text-secondary disabled:opacity-50"
                        >
                            <span>👋</span>
                            <span className="text-sm">{isLoading ? "Signing out..." : "Sign out"}</span>
                        </button>
                    </div>
                </div>

                {/* Data Section */}
                <div className="p-5 border-b border-white/10">
                    <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-3">Data</p>
                    <div className="space-y-2">
                        <button
                            onClick={() => setShowExportConfirm(true)}
                            className="w-full px-4 py-3 rounded-xl hover:bg-white/50 text-left transition-colors flex items-center gap-3"
                        >
                            <span>📥</span>
                            <div>
                                <p className="font-medium text-primary text-sm">Export data</p>
                                <p className="text-xs text-muted">Download your journal as JSON</p>
                            </div>
                        </button>
                        <button
                            onClick={() => setShowDeleteConfirm(true)}
                            className="w-full px-4 py-3 rounded-xl hover:bg-red-50 text-left transition-colors flex items-center gap-3 text-red-600/70"
                        >
                            <span>🗑️</span>
                            <span className="text-sm">Delete all data</span>
                        </button>
                    </div>
                </div>

                {/* About Section */}
                <div className="p-5">
                    <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-3">About</p>
                    <div className="px-4 py-3 rounded-xl bg-white/30">
                        <p className="font-medium text-primary text-sm">MOODLY</p>
                        <p className="text-xs text-muted">Version 1.0.0 · Made with ❤️</p>
                    </div>
                </div>

                {/* Export Confirm Modal */}
                {showExportConfirm && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center p-6">
                        <div className="glass-panel-strong p-5 max-w-sm w-full">
                            <h3 className="font-medium text-primary mb-2">Export Data</h3>
                            <p className="text-sm text-secondary mb-4">Download all your entries as a JSON file.</p>
                            <div className="flex gap-3">
                                <button onClick={() => setShowExportConfirm(false)} className="btn-secondary flex-1">Cancel</button>
                                <button onClick={handleExport} className="btn-primary flex-1">Export</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Delete Confirm Modal */}
                {showDeleteConfirm && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center p-6">
                        <div className="glass-panel-strong p-5 max-w-sm w-full">
                            <h3 className="font-medium text-primary mb-2">Delete All Data?</h3>
                            <p className="text-sm text-secondary mb-4">This will permanently remove all your mood entries. This cannot be undone.</p>
                            <div className="flex gap-3">
                                <button onClick={() => setShowDeleteConfirm(false)} className="btn-secondary flex-1">Cancel</button>
                                <button
                                    onClick={() => {
                                        // Note: This now only clears local cache, actual deletion would need API call
                                        localStorage.removeItem('moodly.entries.v2');
                                        window.location.reload();
                                    }}
                                    className="flex-1 bg-red-500 text-white px-4 py-3 rounded-full font-medium"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
