import styled from "styled-components";

export const DashboardCard = styled.div({
  minHeight: 0,
  width: "100%",
  maxWidth: 560,
  margin: "0 auto",
  boxSizing: "border-box",
  display: "block",
  boxShadow: "0 24px 64px #263f2b16",
  border: "1px solid #ffffff",
  borderRadius: 24,
  padding: "30px 34px",
  backgroundColor: "#fff",
  color: "#263b2b",
  position: "relative",
  fontFamily: "Poppins",
});

export const CategoryCard = styled.div({
  minHeight: "100vh",
  width: "100%",
  color: "#243c2c",
  background: "#f5f4ef",
  fontFamily: "Poppins",
});

export const LoginCard = styled.div({
  height: "200px",
  width: "500px",
  display: "inline-block",
  alignContent: "center",
  justifyContent: "center",
  boxShadow: "4px 4px 20px 0px #0000003d",
  borderRadius: 8,
  padding: 2,
  backgroundColor: "#fff",
  color: "black",
  position: "relative",
  fontFamily: "Poppins",
});

export const QuestionContainer = styled.div({
  minHeight: 132,
  lineBreak: "normal",
  display: "flex",
  alignItems: "center",
  color: "#263b2b",
  fontSize: 23,
  lineHeight: 1.4,
  fontWeight: 700,
  backgroundColor: "#fff",
});

export const OptionsContainer = styled.div({
  minHeight: 206,
  padding: "4px 0",
  backgroundColor: "#fff",
});

export const OptionAnswer = styled.div({
  minHeight: 48,
  display: "flex",
  padding: "8px 12px",
  alignItems: "center",
  textAlign: "left",
  gap: 12,
  margin: "8px 0",
  border: "1px solid #e6ebe3",
  borderRadius: 12,
  color: "#536355",
  cursor: "pointer",
  transition: "all .18s ease",
  "&:hover": { borderColor: "#92aa88", background: "#f7faf5" },
});

export const NextButton = styled.button({
  marginTop: 8,
  width: "100%",
  minHeight: 48,
  padding: "0 16px",
  border: 0,
  borderRadius: 12,
  backgroundColor: "#315c3b",
  cursor: "pointer",
  color: "#fff",
  fontWeight: 700,
  "&:hover:not(:disabled)": { backgroundColor: "#254b2f" },
  "&:disabled": { backgroundColor: "#e1e7de", color: "#99a397", cursor: "not-allowed" },
});

export const RoundContainer = styled.div({
  width: "100%",
  maxWidth: 560,
  boxSizing: "border-box",
  padding: "14px 4px",
  margin: "0 auto 8px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: 8,
});

export const RoundItem = styled.div({
  height: 32,
  width: 32,
  flex: "0 0 32px",
  backgroundColor: "#edf0ea",
  color: "#7d897c",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: "50%",
  fontSize: 11,
  fontWeight: 700,
});

export const MessageContainer = styled.div({
  minHeight: 430,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  position: "relative",
  backgroundColor: "#fff",
});

export const MessageBox = styled.div({
  fontSize: 23,
  fontWeight: 700,
});

export const LoginTitle = styled.div({
  fontSize: 20,
});

export const InputField = styled.input({
  width: "100%",
  padding: 6,
  fontFamily: "Poppins",
  borderRadius: 5,
  border: "1px solid #7882A4",
  color: "black",
  backgroundColor: "#fff",
  "::placeholder": {
    color: "#black",
  },
});

export const LoginButton = styled.button({
  height: 35,
  fontSize: 14,
  width: "50%",
  padding: 0,
  margin: 0,
  background: "#7e6df3",
  color: "#fff",
  "&:disabled": {
    backgroundColor: "#9f8cca",
    color: "#3e394c",
    cursor: "not-allowed",
  },
});

export const LoginHeader = styled.div({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginTop: 25,
});

export const LoginBody = styled.div({
  height: 50,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: 20,
});

export const CategoryHeader = styled.div({
  fontSize: 40,
  color: "#203b29",
  fontWeight: 700,
  fontFamily: "Poppins",
});

export const CategoryItemContainer = styled.div({
  minHeight: 205,
  width: "100%",
  padding: 20,
  textAlign: "left",
  color: "#263b2b",
  background: "linear-gradient(155deg, #fff 0%, #fff 68%, #f7f9f5 100%)",
  border: "1px solid #e7ebe3",
  boxShadow: "0 10px 28px #233b2810",
  display: "flex",
  borderRadius: 22,
  overflow: "hidden",
  position: "relative",
  transition: "transform .22s ease, box-shadow .22s ease, border-color .22s ease",
  cursor: "pointer",
  "&::before": { content: "\"\"", position: "absolute", top: 0, left: 20, right: 20, height: 3, borderRadius: "0 0 3px 3px", background: "var(--category-accent)" },
  "&::after": { content: "\"\"", position: "absolute", width: 112, height: 112, right: -48, top: 42, borderRadius: "50%", background: "var(--category-accent)", opacity: 0.055, pointerEvents: "none" },
  "&:hover": { cursor: "pointer", transform: "translateY(-5px)", borderColor: "var(--category-accent)", boxShadow: "0 18px 36px #233b2820" },
  "&:focus-visible": { outline: "3px solid #72956e", outlineOffset: 3 },
  "&.is-completed": { background: "#f4f6f1", cursor: "default" },
  "&.is-completed:hover": { cursor: "default" },
});

export const CategoryBody = styled.div({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
  alignItems: "stretch",
  gap: 18,
  width: "100%",
});

export const MessageSubContainer = styled.div({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
});

export const TakeAnotherQuiz = styled.button({
  padding: "14px 18px",
  color: "#fff",
  backgroundColor: "#315c3b",
  width: "100%",
  border: 0,
  borderRadius: 12,
  fontWeight: 700,
});

export const Passed = styled.span({
  display: "inline-flex",
  alignItems: "center",
  gap: 5,
  padding: "6px 9px",
  borderRadius: 999,
  background: "#e8f1e5",
  color: "#4d744e",
  fontSize: 10,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: ".06em",
});

export const CategoryItemTitle = styled.div({
  color: "#263b2b",
  fontSize: 22,
  fontWeight: 700,
  lineHeight: 1.2,
  fontFamily: "Poppins",
});

export const LinearTimerContainer = styled.div({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  width: "100%",
  height: "5px",
  borderRadius: "5px",
  backgroundColor: "#ccc",
  marginTop: -29,
  
});

export const LinearTimerBar = styled.div({
  height: "100%",
  backgroundColor: "#f5c842",
  borderRadius: "5px",
  transition: "width 1s ease-in-out",
});

export const LoginMainContainer = styled.div({
  minHeight: "100vh",
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "stretch",
  background: "#f5f4ef",
  position: "relative",
});

export const LoginHeaderTitle = styled.div({
  fontSize: 50,
  color: "black",
  textAlign: "center",
  marginBottom: 40,
});
