function Header(props)
{
    return(
        <div>
            <p className="text-3xl font-bold">Hello {props.username}..!</p>
            <p>I help you manage your activities :)</p>
        </div>
    )
}

export default Header