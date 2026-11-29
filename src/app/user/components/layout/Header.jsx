"use client";
import Link from "next/link";
import styles from "./Header.module.css";
import { useEffect } from "react";


import { useRole } from "@/app/components/RoleProvider";
import { useUnreadNot } from "@/app/hooks/useUnreadNot";
import { useRouter } from "next/navigation";

export const Header = ({ toggleSidebar }) => {
  const { role } = useRole();
  const router = useRouter();

  useEffect(() => {
    if (role === "Admin") {
      router.push("/user/admin/dashboard");
    } else if (role === "Student") {
      router.push("/user/student/dashboard");
    } else {
      router.push("/account/Login")
    }
  }, [role]);

  const { data } = useUnreadNot({
    enabled: role !== "Unauthorized" && role !== null,
  });
  const hasUnreadNotifications =
    data?.status === "success" ? data.hasUnread : false;

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <>
      <nav
        className={` ${styles.header} navbar navbar-expand-lg navbar-dark fixed-top `}
        aria-label="Main navigation"
      >
        <div className={`container-xxl ${styles.navContainer}`}>
          <button
            type="button"
            className={styles.sidebarToggle}
            onClick={() => toggleSidebar?.()}
            aria-label="Toggle sidebar"
          >
            <i className="bi bi-list fs-4"></i>
          </button>
          <h1 className={`navbar-brand ${styles.brand}`}>
            <i className="bi bi-journal-check" aria-hidden="true"></i>
            Virtual Question Bank
          </h1>
          <button
            className={`navbar-toggler ${styles.navToggler}`}
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className={`navbar-toggler-icon ${styles.navTogglerIcon}`}></span>
          </button>
          <div className={`collapse navbar-collapse ${styles.collapsePanel}`} id="navbarNav">
            <ul className={`navbar-nav ms-auto ${styles.navList}`}>
              <li className="nav-item">
                <Link href="/question" className={`nav-link ${styles.navLink}`}>
                  <i className="bi bi-question-circle-fill fs-5 me-1"></i>
                  <span>Questions</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href={
                    role === "Admin"
                      ? "/user/admin/adminNotification"
                      : "/user/student/studentNotification"
                  }
                  className={`nav-link ${styles.navLink}`}
                >
                  <span className="d-flex align-items-center justify-content-start">
                    <div className="position-relative">
                      <div
                        className={`bi bi-bell-fill fs-5  ${
                          hasUnreadNotifications ? styles.shake : ""
                        }`}
                      ></div>
                      {hasUnreadNotifications && (
                        <span className={styles.notificationDot}></span>
                      )}
                    </div>
                    <span className="ms-1">Notifications</span>
                  </span>
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href={
                    role === "Admin"
                      ? "/user/admin/adminProfile"
                      : "/user/student/studentProfile"
                  }
                  className={`nav-link d-flex align-items-center ${styles.navLink}`}
                >
                  <i className="bi bi-person-circle fs-5 me-1"></i>
                  <span>Profile</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};
