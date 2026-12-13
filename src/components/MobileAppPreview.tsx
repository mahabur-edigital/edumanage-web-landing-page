import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  UsersRound,
} from "lucide-react";
import bellArt from "../assets/mobile-3d-bell.png";
import capArt from "../assets/mobile-3d-cap.png";
import chatArt from "../assets/mobile-3d-chat.png";
import mobileAppShowcase from "../assets/mobile-app-device-showcase.png";
import pencilArt from "../assets/mobile-3d-pencil.png";

function MobileAppPreview() {
  return (
    <section className="mobile-app-section section-pad" id="mobile-app">
      <div className="container mobile-app-layout">
        <div className="mobile-app-copy">
          <span className="section-kicker">
            The school app, made for everyone
          </span>
          <h2>
            One school app. <span>The right view for every role.</span>
          </h2>
          <p>
            Students can check attendance, homework, fees, and school updates.
            Teachers can manage classes, mark attendance, and share learning
            updates—all from a phone.
          </p>
          <div className="mobile-role-details">
            <div>
              <span className="mobile-role-icon student-role-icon">
                <GraduationCap size={18} />
              </span>
              <span>
                <b>For students</b>
                <small>School-day essentials, all in one place.</small>
              </span>
              <CheckCircle2 size={16} />
            </div>
            <div>
              <span className="mobile-role-icon teacher-role-icon">
                <UsersRound size={17} />
              </span>
              <span>
                <b>For teachers</b>
                <small>Class tools and updates on the go.</small>
              </span>
              <CheckCircle2 size={16} />
            </div>
          </div>
          <p className="mobile-app-access-note">
            Student and teacher screens show illustrative sample data.
          </p>
          <a href="#demo" className="text-link">
            Explore the IEMS experience <ArrowRight size={15} />
          </a>
        </div>

        <div className="mobile-app-visual mobile-app-static-visual">
          <div className="mobile-app-static-orbit" aria-hidden="true" />
          <div className="mobile-app-static-role-switch" aria-hidden="true">
            <span className="active">Student</span>
            <span>Teacher</span>
          </div>
          <img
            className="mobile-app-static-art"
            src={mobileAppShowcase}
            alt="IEMS student and teacher mobile app previews displayed on two smartphones"
          />
          <img
            className="mobile-app-static-icon mobile-app-static-bell"
            src={bellArt}
            alt=""
            aria-hidden="true"
          />
          <img
            className="mobile-app-static-icon mobile-app-static-cap"
            src={capArt}
            alt=""
            aria-hidden="true"
          />
          <img
            className="mobile-app-static-icon mobile-app-static-chat"
            src={chatArt}
            alt=""
            aria-hidden="true"
          />
          <img
            className="mobile-app-static-icon mobile-app-static-pencil"
            src={pencilArt}
            alt=""
            aria-hidden="true"
          />
          <span className="mobile-app-static-caption">
            Student and teacher app preview · Sample school data
          </span>
        </div>
      </div>
    </section>
  );
}

export default MobileAppPreview;
