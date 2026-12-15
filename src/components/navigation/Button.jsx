export default function Button(props) {
    const {text, variant} = props
    const defaultBtn = "bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded"
    const primaryBtn = "border border-gray-300 rounded text-gray-900"
    const normalBtn = "text-gray-900"
    
    return (
        <>
        <button
        className={`
            ${defaultBtn} 
            ${variant === 'primary' ? primaryBtn : ""}
            ${variant === 'normal' ? normalBtn : ""}`
        }
        >
            {text}
            </button>
        
        </>
    );
}
