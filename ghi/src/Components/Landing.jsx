import React from 'react';
import * as Components from './LandingComp.jsx';

function Landing() {
    const [signIn, toggle] = React.useState(true)
    return (
        <Components.CenteredContainer>
            <Components.Container>
                <Components.SignUpContainer $signin={signIn}>
                    <Components.Form>
                        <Components.Title>Join Us</Components.Title>
                        <Components.Input
                            type="text"
                            placeholder="First Name"
                        />
                        <Components.Input type="text" placeholder="Last Name" />
                        <Components.Input type="email" placeholder="Email" />
                        <Components.Input
                            type="password"
                            placeholder="Password"
                        />
                        <Components.Button>Sign Up</Components.Button>
                    </Components.Form>
                </Components.SignUpContainer>

                <Components.SignInContainer $signin={signIn}>
                    <Components.Form>
                        <Components.Title>Sign in</Components.Title>
                        <Components.Input type="email" placeholder="Email" />
                        <Components.Input
                            type="password"
                            placeholder="Password"
                        />
                        <Components.Anchor href="#">
                            Forgot your password?
                        </Components.Anchor>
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
                            <Components.GhostButton
                                onClick={() => toggle(true)}
                            >
                                Sign In
                            </Components.GhostButton>
                        </Components.LeftOverlayPanel>

                        <Components.RightOverlayPanel $signin={signIn}>
                            <Components.Title>
                                Start birding today!
                            </Components.Title>
                            <Components.Paragraph>
                                Sign up and begin your birding journey with our
                                growing community.
                            </Components.Paragraph>
                            <Components.GhostButton
                                onClick={() => toggle(false)}
                            >
                                Sigin Up
                            </Components.GhostButton>
                        </Components.RightOverlayPanel>
                    </Components.Overlay>
                </Components.OverlayContainer>
            </Components.Container>
        </Components.CenteredContainer>
    )
}

export default Landing;
