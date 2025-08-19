

const Button = ({children , buttontype,onClickFunction}) => {

    let buttonStyle = buttontype ? 'text-button' : 'button';
    return ( <>
    
        <button className={buttonStyle} onClick={onClickFunction}>{children}</button>
    </>  );
}
 
export default Button;