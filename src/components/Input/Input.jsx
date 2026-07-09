import './Input.css'

function Input({type, placeholder, value, ...props}){
    
    return (
        <input 
            type={type} 
            placeholder={placeholder}
            value={value}
            {...props} 
        />
    )
}

export default Input