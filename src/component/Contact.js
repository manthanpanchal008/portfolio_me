import React, { useRef } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail as MailIcon } from "lucide-react";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

const Contact = () => {
  const form = useRef();

  const formik = useFormik({
    initialValues: {
      user_name: "",
      user_email: "",
      message: "",
    },
    validationSchema: Yup.object({
      user_name: Yup.string().required("Name is required"),
      user_email: Yup.string().email("Invalid email address").required("Email is required"),
      message: Yup.string().required("Message is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      emailjs
        .sendForm(
          "service_r132c4f",
          "template_yibpetm",
          form.current,
          "F9YdKKRUSNwKg7DcI"
        )
        .then(
          (result) => {
            toast.success("Message sent successfully!", {
              theme: "dark",
              position: "bottom-right"
            });
            resetForm();
          },
          (error) => {
            toast.error("Failed to send message.", {
              theme: "dark",
              position: "bottom-right"
            });
          }
        );
    },
  });

  const contactInfo = [
    { icon: <MapPin />, title: "Location", content: "Vastral, Ahmedabad" },
    { icon: <Phone />, title: "Call Me", content: "9624845763" },
    { icon: <MailIcon />, title: "Email", content: "manthanpanchal008@gmail.com" },
  ];

  const socialLinks = [
    { icon: <FaLinkedin size={20} />, url: "https://www.linkedin.com/in/manthanpanchal008/", color: "#0077b5" },
    { icon: <FaGithub size={20} />, url: "https://gitlab.com/manthanpanchal007", color: "#6e5494" },
    { icon: <FaInstagram size={20} />, url: "#", color: "#e1306c" }
  ];

  return (
    <section className="contact-section" id="Contact">
      <div className="container">
        <div className="headline mb-5 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="name_color"
            style={{ fontSize: '3rem' }}
          >
            Get In Touch
          </motion.h1>
          <div className="mx-auto" style={{ width: '60px', height: '4px', background: 'var(--primary)', borderRadius: '2px', marginTop: '10px' }}></div>
        </div>

        <div className="row g-5">
          <div className="col-lg-5">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="pe-lg-5"
            >
              <h2 className="mb-4">Let's connect</h2>
              <p className="mb-5" style={{ color: 'var(--text-muted)' }}>
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>

              <div className="contact-info-list">
                {contactInfo.map((info, index) => (
                  <div className="d-flex align-items-center gap-4 mb-4" key={index}>
                    <div style={{ color: 'var(--primary)', background: 'rgba(255,153,45,0.1)', padding: '12px', borderRadius: '12px' }}>
                      {info.icon}
                    </div>
                    <div className="pl-3">
                      <h6 className="mb-0" style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>{info.title}</h6>
                      <div style={{ fontWeight: '500' }}>{info.content}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="social-links d-flex g-3 mt-5">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.1, backgroundColor: link.color }}
                    className="mr-3 glass d-flex align-items-center justify-content-center"
                    style={{ width: '45px', height: '45px', borderRadius: '12px', color: '#fff', textDecoration: 'none' }}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="col-lg-7">
            <motion.div 
              className="card-premium p-4 p-md-5"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form ref={form} onSubmit={formik.handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-4">
                    <label className="form-label small text-muted text-uppercase fw-bold">Your Name</label>
                    <input
                      type="text"
                      name="user_name"
                      className={`form-control glass ${formik.touched.user_name && formik.errors.user_name ? "is-invalid" : ""}`}
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: '#fff', padding: '12px' }}
                      {...formik.getFieldProps("user_name")}
                    />
                  </div>
                  <div className="col-md-6 mb-4">
                    <label className="form-label small text-muted text-uppercase fw-bold">Email Address</label>
                    <input
                      type="email"
                      name="user_email"
                      className={`form-control glass ${formik.touched.user_email && formik.errors.user_email ? "is-invalid" : ""}`}
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: '#fff', padding: '12px' }}
                      {...formik.getFieldProps("user_email")}
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="form-label small text-muted text-uppercase fw-bold">Message</label>
                  <textarea
                    name="message"
                    rows="6"
                    className={`form-control glass ${formik.touched.message && formik.errors.message ? "is-invalid" : ""}`}
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: '#fff', padding: '12px' }}
                    {...formik.getFieldProps("message")}
                  ></textarea>
                </div>
                <button type="submit" className="btn-premium btn-primary-filled w-100 justify-content-center">
                  Send Message <Send size={18} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
        
        <footer className="mt-5 pt-5 text-center border-top" style={{ borderColor: 'var(--glass-border) !important' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            © {new Date().getFullYear()} Manthan Panchal. Built with React & Modern UI.
          </p>
        </footer>
      </div>
      <style>{`
        .form-control:focus {
          border-color: var(--primary) !important;
          background: rgba(255,255,255,0.05) !important;
          box-shadow: none !important;
        }
      `}</style>
    </section>
  );
};

export default Contact;
