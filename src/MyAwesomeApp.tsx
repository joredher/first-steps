
interface MyAwesomeAppProps {
    firstName: string;
    lastName: string;
}

    let isActive: boolean = true;


const changeState = () => {
        isActive = !isActive;
    };


export function MyAwesomeApp (props: MyAwesomeAppProps){

    const relatives = ['Jorge', 'Hernandez', 'Eduardo', 'Hernandez']

    // const changeState = () => {
    //     isActive = !isActive;
    // };

    return (
    <div data-testid="my-awesome-app">

        <div>
            <h1>{props.firstName}</h1>
            <p>{props.lastName}</p>
        </div>

        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>

        <button onClick={changeState}>
            Change State
        </button>

        <ul>
            {relatives.map((relative, index) => (
                <li key={index}>{relative}</li>
            ))}
        </ul>

        <form  action="">
            <input type="text" placeholder="Ingrese su nombre" value={props.firstName}/>
            <input type="text" placeholder="Ingrese su apellido" value={props.lastName}/>
        </form>
        <p>{isActive ? 'Activo' : 'Inactivo'}</p>
    </div>
    )
}