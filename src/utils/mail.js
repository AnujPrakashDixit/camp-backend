import Mailgen from "mailgen";
import nodemailer from "nodemailer"


const sendEmail = async (options) => {
    const mailGenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Task Manager",
            link: "https://taskmanagerlink.com"
        }
    })

    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent);

    const emailHtml = mailGenerator.generate(options.mailgenContent);


    const transpoter = nodemailer.createTransport({
        host: process.env.MAILTRAP_HOST,
        port:process.env.MAILTRAP_PORT,
        auth:{
            user:process.env.MAILTRAP_USER,
            pass:process.env.MAILTRAP_PASS
        }
    })

    const mail = {
        from:"mail.taskmanager@example.com",
        to:options.email,
        subject:options.subject,
        text:emailTextual,
        html:emailHtml
    }
    try{
        await transpoter.sendMail(mail)
    }
    catch(error){
        console.error("Email service failed silently. Make sure that you have provided your MAILTRAP credentials in the .env file")
        console.error("Error", error.message);
    }
}

const emailVerificationMailgenContent = function (username, verificationUrl) {
    return {
        body: {
            name: username,
            intro: "Welcome to our App! we're excited to have you on board",
            action: {
                instructions: "To verify your email please click on the following button",
                button: {
                    colors: "#22BC66",
                    text: "Verify your email",
                    link: verificationUrl
                }
            },
            outro: "Need help, or have questions? Just reply to this email, we'd love to help"
        }
    }
}

const forgotPasswordMailgenContent = function (username, forgotPasswordUrl) {
    return {
        body: {
            name: username,
            intro: "we got a request to reset the password of your account",
            action: {
                instructions: "To reset your password please click on the following button",
                button: {
                    colors: "#226abc",
                    text: "Reset password",
                    link: forgotPasswordUrl
                }
            },
            outro: "Need help, or have questions? Just reply to this email, we'd love to help"
        }
    }
}

export {
    emailVerificationMailgenContent,
    forgotPasswordMailgenContent,
    sendEmail
}