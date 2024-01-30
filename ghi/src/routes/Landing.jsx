import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useLoginMutation, useGetTokenQuery } from '../Components/api/birddexApi.js'
import * as Components from '../Components/LandingComp.jsx'
import { setId } from '../Components/authUser/userSlice.js'

const defaultUserInfo = {
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    location: '',
}

function Landing() {
    const [signIn, toggle] = React.useState(true)
    const [userInfo, setUserInfo] = React.useState(defaultUserInfo)
    const [err, setErr] = React.useState(null)
    const {data: authUser} = useGetTokenQuery()
    const [login] = useLoginMutation()
    const dispatch = useDispatch()

    const reset = () => {
        toggle(!signIn)
        setUserInfo(defaultUserInfo)
    }

    // GET /token, respond accordingly.
    // const getToken = async () => {
    //     const url = 'http://localhost:8000/token'

    //     const fetchConfig = {
    //         method: 'get',
    //         credentials: 'include',
    //     }

    //     try {
    //     const response = await fetch(url, fetchConfig)

    //     if (response.ok) {
    //         const data = await response.json()
    //         if (data !== null) {
    //             dispatch(setId(data.user.id))
    //         }
    //     } else {
    //         setErr(
    //           <div
    //             className={"alert alert-warning alert-dismissible"}
    //             role="alert"
    //           >
    //             {response.status_code +
    //               " Invalid request at GET/token API: " +
    //               response.test}
    //           </div>
    //         );
    //     }
    //     } catch (e) {
    //         setErr(
    //           <div
    //             className={"alert alert-danger alert-dismissible"}
    //             role="alert">{"Failed to fetch at Manufacturers API: " + e}
    //           </div>
    //         );
    //     }
    // }

    // React.useEffect(() => {
    //     getToken()
    // }, [])

    const handleSubmit = (e) => {
        e.preventDefault()
        login(username, password)
        e.target.reset()
    }

    // const handleSubmit = async (e) => {
    //     e.preventDefault()

    //     let url
    //     let fetchConfig
    //     if (e.target.name === 'signInForm') {
    //         url = 'http://localhost:8000/token'

    //         fetchConfig = {
    //             method: 'post',
    //             credentials: 'include',
    //             body: new URLSearchParams({
    //                 username: userInfo.email,
    //                 password: userInfo.password,
    //             }),
    //             headers: {
    //                 'Content-Type': 'application/x-www-form-urlencoded',
    //             },
    //         }
    //     } else {
    //         url = 'http://localhost:8000/api/users'

    //         fetchConfig = {
    //             method: 'post',
    //             credentials: 'include',
    //             body: JSON.stringify(userInfo),
    //             headers: {
    //                 'Content-Type': 'application/json',
    //             },
    //         }
    //     }

    //     try {
    //         const response = await fetch(url, fetchConfig)

    //         if (response.ok) {
    //             getToken()
    //         } else {
    //             setErr(
    //                 <div
    //                     className={'alert alert-warning alert-dismissible'}
    //                     role="alert"
    //                 >
    //                     {response.status_code +
    //                         ' Invalid request at GET/token API: ' +
    //                         response.test}
    //                 </div>
    //             )
    //         }
    //     } catch (e) {
    //         setErr(
    //           <div
    //                 className={'alert alert-danger alert-dismissible'}
    //                 role="alert"
    //             >
    //                 {'Failed to fetch at Manufacturers API: ' + e}
    //             </div>
    //         )
    //     }
    // }
    const handleChange = (e) => {
        setUserInfo({
            ...userInfo,
            [e.target.name]: e.target.value,
        })
    }

    return (
        <>
            {authUser ? <Navigate to="/dashboard" /> : null}
            <Components.CenteredContainer>
                <Components.Container>
                    <Components.SignUpContainer $signin={signIn}>
                        <Components.Form
                            onSubmit={handleSubmit}
                            name="signUpForm"
                        >
                            <Components.Title>Join Us</Components.Title>
                            {err ? (
                                <div
                                    className={
                                        'alert alert-danger alert-dismissible'
                                    }
                                    role="alert"
                                >
                                    {'Failed to fetch at Manufacturers API: ' +
                                        err}
                                </div>
                            ) : null}
                            <Components.Input
                                type="text"
                                placeholder="First Name"
                                name="first_name"
                                value={userInfo.firstName}
                                onChange={handleChange}
                            />
                            <Components.Input
                                type="text"
                                placeholder="Last Name"
                                name="last_name"
                                value={userInfo.lastName}
                                onChange={handleChange}
                            />
                            <Components.Input
                                type="location"
                                placeholder="Location"
                                name="location"
                                value={userInfo.location}
                                onChange={handleChange}
                            />
                            <Components.Input
                                type="email"
                                placeholder="Email"
                                name="email"
                                value={userInfo.email}
                                onChange={handleChange}
                            />
                            <Components.Input
                                type="password"
                                placeholder="Password"
                                name="password"
                                value={userInfo.password}
                                onChange={handleChange}
                            />
                            <Components.Button>Sign Up</Components.Button>
                        </Components.Form>
                    </Components.SignUpContainer>

                    <Components.SignInContainer $signin={signIn}>
                        <Components.Form
                            onSubmit={handleSubmit}
                            name="signInForm"
                        >
                            <Components.Title>Sign in</Components.Title>
                            {err ? (
                                <div
                                    className={
                                        'alert alert-danger alert-dismissible'
                                    }
                                    role="alert"
                                >
                                    {'Failed to fetch at Manufacturers API: ' +
                                        err}
                                </div>
                            ) : null}
                            <Components.Input
                                type="email"
                                placeholder="Email"
                                name="email"
                                value={userInfo.email}
                                onChange={handleChange}
                            />
                            <Components.Input
                                type="password"
                                placeholder="Password"
                                name="password"
                                value={userInfo.password}
                                onChange={handleChange}
                            />
                            <Components.Button>Sigin In</Components.Button>
                        </Components.Form>
                    </Components.SignInContainer>

                    <Components.OverlayContainer $signin={signIn}>
                        <Components.Overlay $signin={signIn}>
                            <Components.LeftOverlayPanel $signin={signIn}>
                                <Components.Title>
                                    Birds! Birds! Everywhere!
                                </Components.Title>
                                <Components.Paragraph>
                                    Back to birding
                                </Components.Paragraph>
                                <Components.GhostButton onClick={reset}>
                                    Sign In
                                </Components.GhostButton>
                            </Components.LeftOverlayPanel>

                            <Components.RightOverlayPanel $signin={signIn}>
                                <Components.Title>
                                    Start birding today!
                                </Components.Title>
                                <Components.Paragraph>
                                    Sign up and begin your birding journey with
                                    our growing community.
                                </Components.Paragraph>
                                <Components.GhostButton onClick={reset}>
                                    Sigin Up
                                </Components.GhostButton>
                            </Components.RightOverlayPanel>
                        </Components.Overlay>
                    </Components.OverlayContainer>
                </Components.Container>
            </Components.CenteredContainer>
        </>
    )
}

export default Landing
