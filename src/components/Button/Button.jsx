import './Button.css';

function Button({label, className, onClick, ...props}){

    return (
        <button className={className} onClick={onClick} {...props}>{label}</button>
    )
}

export default Button