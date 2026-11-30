export default function DelniLogo({ className = '', text = true, ...props }) {
    return (
        <img
            {...props}
            src="/images/Logo.png"
            alt="Application Logo"
            className={`object-contain mx-auto w-1/3 h-1/4 ${className}`}
        />
    );
}
