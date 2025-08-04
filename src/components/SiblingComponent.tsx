export const SiblingComponent = () => {
    return (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <h3 className="text-lg font-semibold mb-2">What's Happening:</h3>
            <div className="space-y-2 text-sm">
                <p><strong>🚀 Mounting:</strong> Click "Mount Component" to see the component initialize</p>
                <p><strong>🔄 Updating:</strong> Use "Update Counter Prop" or the child's state button to trigger re-renders</p>
                <p><strong>🗑️ Unmounting:</strong> Click "Unmount Component" to remove it and run cleanup</p>
            </div>
        </div>
    )
};