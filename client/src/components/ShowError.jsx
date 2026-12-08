export default function ShowError({ errorMessage }) {
    return (
        <>
            <div className="show-error">
                <h4>An Error Has Occured</h4>
                <p>{errorMessage}</p>
            </div>
        </>
    );
}
