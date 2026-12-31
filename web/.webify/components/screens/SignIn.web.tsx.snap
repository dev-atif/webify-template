import React from "react";
import { useTheme } from "../../theme.web";
import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";
type SignInScreenProps = {
    onBack?: () => void;
    onSignIn?: () => void;
    onForgotPassword?: () => void;
    onContinueWithPhone?: () => void;
    onCreateAccount?: () => void;
};
export const SignInScreen = ({ onBack = () => { }, onSignIn = () => { }, onForgotPassword = () => { }, onContinueWithPhone = () => { }, onCreateAccount = () => { }, }: SignInScreenProps) => {
    const theme = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "24px",
        gap: "24px",
        justifyContent: "space-between",
        flex: 1
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "32px"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center"
    }}>
          <button onClick={() => onBack()} style={{
        backgroundColor: theme.semantic.background.surface,
        color: "#ffffff",
        border: "none",
        padding: "10px 16px",
        fontSize: "16px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        cursor: "pointer",
        fontWeight: "600",
        borderRadius: "8px",
        whiteSpace: "nowrap",
        flexShrink: "0",
        fontFamily: "Parkinsans"
    }}>
            <ChevronLeftIcon color="white"/>
          </button>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px"
    }}>
          <h1 style={{
        fontFamily: "Parkinsans"
    }}>Welcome back</h1>

          <p style={{
        fontFamily: "Parkinsans",
        fontSize: "18px"
    }}>Sign in to see your bag and orders.</p>
        </div>

        {/* FORM */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "24px"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        width: "100%"
    }}>
              <label style={{
        fontSize: "13px",
        fontWeight: "600",
        color: "#382B29",
        fontFamily: "Parkinsans"
    }}>Email</label>
              <input placeholder="you@example.com" autoCapitalize="none" style={{
        width: "100%",
        borderRadius: "8px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: theme.semantic.border.default,
        backgroundColor: theme.semantic.background.surface,
        color: "#382B29",
        padding: "10px 14px",
        fontSize: "14px",
        boxSizing: "border-box",
        outline: "none",
        fontFamily: "Parkinsans",
        height: "50px"
    }} onFocus={e => {
        e.currentTarget.style.borderColor = theme.border.focus;
    }} onBlur={e => {
        e.currentTarget.style.borderColor = theme.semantic.border.default;
    }}/>
            </div>
          </div>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        width: "100%"
    }}>
              <label style={{
        fontSize: "13px",
        fontWeight: "600",
        color: "#382B29",
        fontFamily: "Parkinsans"
    }}>Password</label>
              <div style={{
        position: "relative",
        width: "100%",
        display: "flex",
        alignItems: "center"
    }}>
      <input placeholder="Your password" type="password" style={{
        width: "100%",
        borderRadius: "8px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: theme.semantic.border.default,
        backgroundColor: theme.semantic.background.surface,
        color: "#382B29",
        fontSize: "14px",
        boxSizing: "border-box",
        outline: "none",
        fontFamily: "Parkinsans",
        height: "50px",
        padding: "10px 42px 10px 14px"
    }} onFocus={e => {
        e.currentTarget.style.borderColor = theme.border.focus;
    }} onBlur={e => {
        e.currentTarget.style.borderColor = theme.semantic.border.default;
    }}/>
      <button type="button" aria-label="Toggle password visibility" onClick={e => {
        const inp = e.currentTarget.previousElementSibling as HTMLInputElement | null;
        if (inp) {
            const showText = inp.type === "password";
            inp.type = showText ? "text" : "password";
            const eyeOpen = e.currentTarget.querySelector("[data-eye-open]") as HTMLElement | null;
            const eyeOff = e.currentTarget.querySelector("[data-eye-off]") as HTMLElement | null;
            if (eyeOpen)
                eyeOpen.style.display = showText ? "none" : "inline-flex";
            if (eyeOff)
                eyeOff.style.display = showText ? "inline-flex" : "none";
        }
    }} style={{
        position: "absolute",
        right: "8px",
        top: "50%",
        transform: "translateY(-50%)",
        border: "none",
        backgroundColor: "transparent",
        color: "#817773",
        padding: "4px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer"
    }}>
          <span data-eye-open="true" style={{ display: "inline-flex" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </span>
          <span data-eye-off="true" style={{ display: "none" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
              <line x1="1" y1="1" x2="23" y2="23"/>
            </svg>
          </span>
        </button>
    </div>
            </div>

            <div style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-end"
    }}>
              <button onClick={onForgotPassword} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit"
    }}>
                <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: theme.semantic.text.link
    }}>
                  Forgot password?
                </p>
              </button>
            </div>
          </div>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
            <button onClick={onSignIn} style={{
        backgroundColor: "#0b4b89",
        color: "#000000",
        border: "none",
        padding: "10px 16px",
        fontSize: "16px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        cursor: "pointer",
        fontWeight: "600",
        borderRadius: "16px",
        whiteSpace: "nowrap",
        flexShrink: "0",
        fontFamily: "Parkinsans",
        width: "100%",
        height: "64px"
    }}>
              Sign in
            </button>

            <button onClick={onContinueWithPhone} style={{
        backgroundColor: "transparent",
        color: "#ffffff",
        borderWidth: "1.5px",
        borderStyle: "solid",
        borderColor: theme.semantic.border.default,
        padding: "10px 16px",
        fontSize: "16px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        cursor: "pointer",
        fontWeight: "600",
        borderRadius: "16px",
        whiteSpace: "nowrap",
        flexShrink: "0",
        fontFamily: "Parkinsans",
        width: "100%",
        height: "64px"
    }}>
              Continue with phone
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM CREATE ACCOUNT */}
      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center",
        justifyContent: "center"
    }}>
        <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px"
    }}>New here?</p>

        <button onClick={onCreateAccount} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit"
    }}>
          <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "700",
        color: theme.semantic.text.link
    }}>
            Create account
          </p>
        </button>
      </div>
    </div>);
};
export default SignInScreen;
