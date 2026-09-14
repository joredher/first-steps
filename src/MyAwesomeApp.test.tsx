import { describe, expect, test } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MyAwesomeApp } from "./MyAwesomeApp";


describe('MyAwesomeApp', () => {

    test('should render the name and lastname', () => {
        const { container } = render(<MyAwesomeApp firstName="Eduardo" lastName="Hernandez" />)
        
        const h1 = container.querySelector('h1');

        expect(h1?.innerHTML).toContain('Eduardo');

        const p = container.querySelector('p');

        expect(p?.innerHTML).toContain('Hernandez');

        console.log(h1, p);
    })

    test('should render the name and lastname', () => {
        render(<MyAwesomeApp firstName="Eduardo" lastName="Hernandez" />)
        
        screen.debug();

        const h1 = screen.getByRole('heading', { level: 1 });

        console.log(h1);

    })

    test('Should match the snapshot', () => {
        const { container } = render(<MyAwesomeApp firstName="Eduardo" lastName="Hernandez" />)

        expect(container).toMatchSnapshot();
    })

     test('Should match the snapshot', () => {
       render(<MyAwesomeApp firstName="Eduardo" lastName="Hernandez" />)
        const myAwesomeApp = screen.getByTestId('my-awesome-app');
        expect(myAwesomeApp).toMatchSnapshot();

    })

    
test('should change the displayed state when clicked', () => {
    render(<MyAwesomeApp firstName="Eduardo" lastName="Hernandez" />);

    expect(screen.getByText('Activo')).toBeTruthy();

    const button = screen.getByRole('button', { name: /change state/i });
    fireEvent.click(button);

    expect(screen.getByText('Inactivo')).toBeTruthy();
    expect(screen.queryByText('Activo')).toBeNull();
});
})