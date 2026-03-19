import AlertButton from "./AlertButton";

export default function Toolbar() {

  const buttons = [
    { message: "Downloading!", children: "Download File" },
    { message: "Sharing!", children: "Share Document" },
    { message: "Uploading!", children: "Upload Image" },

    // edge cases
    { message: "No label", children: "" },
    { message: "", children: "No Message" },
    { message: "123345! @#$%^&*()", children: "Special Chars and numbers" },

    
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <section>
        <h2>Test Cases</h2>
        <div style={{ display: "flex", gap: "1rem" }}>
          {buttons.map((btn, index) => (
            <AlertButton
              key={index}
              message={btn.message}
              children={btn.children}
            />
          ))}
        </div>
      </section>
    </div>
  );
}