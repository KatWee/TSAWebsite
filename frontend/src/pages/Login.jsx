import Form from "../components/LoginForm"

function Login() {
    return (
        <div>
            <Form route="/api/token/" method="login" />
            <p>Don't have an account? <a href="/register">Register here</a></p>
        </div>
    )
}
export default Login