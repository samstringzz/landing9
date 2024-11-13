import { Link } from "react-router-dom";

const ContactUs = () => {
  return (
    <>
      {/* <!-- contact-info --> */}
      <div class="contact-info py-[120px] fade-in overflow-hidden">
        <div class="container">
          <div class="grid grid-cols-12 gap-4">
            <div
              class="col-span-4 wow bounceInLeft"
              data-wow-duration="1s"
              data-wow-delay=".5s"
            >
              <div class="contact-info-card bg-texture bg-no-repeat bg-cover bg-center py-[42px] px-8 relative after:absolute after:top-0 after:left-0 after:w-full after:h-[116px] after:bg-Dark-Cyan hover:after:bg-International-Orange text-center transition-all ease-linear duration-300 after:transition-all after:ease-linear after:duration-300">
                <div class="icon w-[120px] h-[120px] rounded-full border-[2px] border-International-Orange bg-white flex items-center justify-center mx-auto z-10 relative mb-5">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M31.6109 24.7786C30.792 23.9259 29.8042 23.47 28.7574 23.47C27.719 23.47 26.7228 23.9175 25.8701 24.7701L23.2024 27.4294C22.9829 27.3112 22.7634 27.2015 22.5523 27.0917C22.2484 26.9398 21.9613 26.7963 21.7165 26.6443C19.2176 25.0572 16.9466 22.9888 14.7685 20.3126C13.7132 18.9787 13.0041 17.8559 12.4891 16.7162C13.1814 16.083 13.823 15.4245 14.4477 14.7914C14.6841 14.555 14.9205 14.3101 15.1569 14.0738C16.9297 12.3009 16.9297 10.0046 15.1569 8.23171L12.8521 5.92697C12.5904 5.66526 12.3203 5.39511 12.067 5.12495C11.5605 4.60153 11.0286 4.06123 10.4798 3.55469C9.66095 2.74423 8.68164 2.31367 7.65169 2.31367C6.62173 2.31367 5.62554 2.74423 4.78131 3.55469C4.77287 3.56313 4.77287 3.56313 4.76443 3.57157L1.89406 6.46727C0.813445 7.54788 0.197159 8.86488 0.0620825 10.3929C-0.140532 12.8581 0.585503 15.1544 1.14269 16.6571C2.51034 20.3464 4.55337 23.7655 7.60103 27.4294C11.2987 31.8447 15.7478 35.3314 20.8301 37.7881C22.7718 38.7083 25.3636 39.7974 28.2593 39.9831C28.4366 39.9915 28.6223 40 28.7911 40C30.7413 40 32.3791 39.2993 33.6623 37.9063C33.6708 37.8894 33.6877 37.881 33.6961 37.8641C34.1351 37.3322 34.6416 36.851 35.1735 36.336C35.5365 35.9899 35.908 35.6269 36.271 35.247C37.1068 34.3774 37.5458 33.3644 37.5458 32.326C37.5458 31.2791 37.0983 30.2745 36.2457 29.4303L31.6109 24.7786ZM34.6332 33.6683C34.6248 33.6683 34.6248 33.6767 34.6332 33.6683C34.3039 34.0229 33.9663 34.3437 33.6032 34.6982C33.0545 35.2217 32.4973 35.7704 31.9739 36.3867C31.1212 37.2985 30.1166 37.729 28.7996 37.729C28.6729 37.729 28.5379 37.729 28.4112 37.7206C25.9039 37.5602 23.5738 36.5809 21.8263 35.7451C17.0479 33.4319 12.8521 30.1479 9.36547 25.9858C6.48665 22.516 4.56181 19.308 3.28703 15.8635C2.5019 13.7614 2.21486 12.1236 2.3415 10.5787C2.42592 9.59092 2.80582 8.77201 3.50653 8.07131L6.38535 5.19249C6.79902 4.80415 7.23802 4.59309 7.66857 4.59309C8.20043 4.59309 8.63099 4.9139 8.90114 5.18405C8.90959 5.19249 8.91803 5.20093 8.92647 5.20938C9.44145 5.69058 9.9311 6.18868 10.4461 6.72054C10.7078 6.99069 10.9779 7.26085 11.2481 7.53944L13.5528 9.84418C14.4477 10.7391 14.4477 11.5664 13.5528 12.4613C13.308 12.7061 13.0716 12.9509 12.8268 13.1873C12.1176 13.9134 11.4423 14.5887 10.7078 15.2472C10.6909 15.2641 10.674 15.2726 10.6656 15.2894C9.93954 16.0155 10.0746 16.7246 10.2266 17.2058C10.235 17.2312 10.2435 17.2565 10.2519 17.2818C10.8513 18.7339 11.6955 20.1015 12.9788 21.7309L12.9872 21.7393C15.3173 24.6097 17.774 26.8469 20.4839 28.5607C20.8301 28.7802 21.1847 28.9575 21.5223 29.1263C21.8263 29.2783 22.1133 29.4218 22.3581 29.5738C22.3919 29.5907 22.4257 29.616 22.4594 29.6329C22.7465 29.7764 23.0166 29.8439 23.2952 29.8439C23.9959 29.8439 24.4349 29.4049 24.5784 29.2614L27.4657 26.3742C27.7527 26.0871 28.2086 25.741 28.7405 25.741C29.2639 25.741 29.6945 26.0702 29.9562 26.3573C29.9646 26.3657 29.9646 26.3657 29.9731 26.3742L34.6248 31.0258C35.4943 31.887 35.4943 32.7734 34.6332 33.6683Z"
                      fill="#DF3F01"
                    />
                    <path
                      d="M21.6139 9.51505C23.8258 9.88651 25.835 10.9334 27.4391 12.5374C29.0431 14.1414 30.0815 16.1507 30.4614 18.3626C30.5543 18.9197 31.0355 19.3081 31.5842 19.3081C31.6518 19.3081 31.7109 19.2996 31.7784 19.2912C32.4031 19.1899 32.8168 18.5989 32.7155 17.9742C32.2596 15.298 30.9933 12.8582 29.06 10.9249C27.1267 8.99163 24.6869 7.72529 22.0107 7.26941C21.386 7.1681 20.8034 7.58177 20.6937 8.19806C20.5839 8.81434 20.9892 9.41375 21.6139 9.51505Z"
                      fill="#DF3F01"
                    />
                    <path
                      d="M39.9513 17.6448C39.1999 13.238 37.1231 9.2279 33.9319 6.03672C30.7407 2.84554 26.7307 0.768738 22.3238 0.0173754C21.7075 -0.0923741 21.125 0.32974 21.0152 0.946026C20.9139 1.57075 21.3276 2.15327 21.9523 2.26302C25.8864 2.92996 29.4744 4.7957 32.3279 7.64075C35.1814 10.4942 37.0387 14.0822 37.7056 18.0163C37.7985 18.5735 38.2797 18.9618 38.8284 18.9618C38.896 18.9618 38.9551 18.9534 39.0226 18.945C39.6389 18.8521 40.061 18.2611 39.9513 17.6448Z"
                      fill="#DF3F01"
                    />
                  </svg>
                </div>
                <h4 class="font-plus-jakarta-sans font-semibold text-[22px] leading-[32px] text-white mb-2">
                  Any Questions
                </h4>
                <Link
                  class="font-jost font-normal text-[18px] leading-[28px] text-white block"
                  to="callto:012-345-6789"
                >
                  012-345-6789
                </Link>
                <Link
                  class="font-jost font-normal text-[18px] leading-[28px] text-white block"
                  to="callto:539-737-1380"
                >
                  539-737-1380
                </Link>
              </div>
            </div>
            <div
              class="col-span-4 wow bounceInUp"
              data-wow-duration="1s"
              data-wow-delay="1s"
            >
              <div class="contact-info-card bg-texture bg-no-repeat bg-cover bg-center py-[42px] px-8 relative after:absolute after:top-0 after:left-0 after:w-full after:h-[116px] after:bg-Dark-Cyan hover:after:bg-International-Orange text-center transition-all ease-linear duration-300 after:transition-all after:ease-linear after:duration-300">
                <div class="icon w-[120px] h-[120px] rounded-full border-[2px] border-International-Orange bg-white flex items-center justify-center mx-auto z-10 relative mb-5">
                  <svg
                    width="45"
                    height="45"
                    viewBox="0 0 45 45"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M23.4294 25.4925C21.7483 25.4847 20.078 25.2213 18.4761 24.7114C15.9164 23.855 14.0153 21.6881 13.4992 19.0388C12.9345 16.319 13.9636 13.4431 16.322 11.1488C16.575 10.9024 16.838 10.6663 17.1108 10.4406C19.5256 8.41901 22.7811 7.71646 25.8146 8.5623C28.7514 9.49966 30.7807 12.1836 30.8822 15.2647C30.9921 17.0382 30.4141 18.7859 29.2683 20.1441C28.3845 21.2573 26.9527 21.7831 25.5585 21.5064C24.9884 21.3881 24.4909 21.0428 24.1807 20.55C23.9024 20.0713 23.831 19.4999 23.983 18.9675C24.6389 16.4883 25.3057 12.7207 25.3123 12.6825C25.3589 12.4186 25.5427 12.1995 25.7946 12.1079C26.0465 12.0163 26.3281 12.066 26.5334 12.2383C26.7386 12.4106 26.8364 12.6793 26.7898 12.9433C26.762 13.1 26.1054 16.8112 25.4334 19.3509C25.3854 19.4916 25.3974 19.6459 25.4667 19.7775C25.5704 19.921 25.7268 20.0174 25.9017 20.0456C26.7551 20.188 27.6172 19.8456 28.1403 19.1564C29.0301 18.0919 29.476 16.7257 29.3853 15.3413C29.312 12.8887 27.7037 10.7476 25.3688 9.99375C22.8201 9.29273 20.0896 9.89161 18.0682 11.595C17.8272 11.795 17.5929 12.0044 17.368 12.2234C16.2021 13.3576 14.3402 15.7109 14.9676 18.7334C15.3891 20.845 16.8972 22.5756 18.9314 23.2818C22.4489 24.4039 27.5033 24.539 30.1664 21.2277C30.428 20.9126 30.8941 20.8657 31.2133 21.1223C31.5325 21.3789 31.5868 21.8441 31.3353 22.1674C29.3661 24.6164 26.3694 25.4925 23.4294 25.4925Z"
                      fill="#DF3F01"
                    />
                    <path
                      d="M20.8605 21.6039C20.0678 21.6175 19.2945 21.3576 18.671 20.8678C17.2314 19.7157 17.1918 17.7143 17.5954 16.3514C17.7313 15.8974 17.9138 15.4588 18.14 15.0425C18.7027 13.907 19.6025 12.9732 20.7163 12.3688C22.1033 11.6491 23.798 11.922 24.8889 13.0408C25.4301 13.6339 25.8378 14.3362 26.0844 15.1004C26.215 15.4881 26.0107 15.909 25.6252 16.0463C25.2398 16.1836 24.8154 15.9866 24.6715 15.6035C24.4937 15.039 24.1981 14.5186 23.8044 14.0768C23.1683 13.4263 22.1773 13.2783 21.379 13.7146C20.5437 14.1856 19.8725 14.9008 19.4553 15.7643C19.2799 16.0878 19.1383 16.4284 19.0326 16.7809C18.7412 17.7668 18.8052 19.0534 19.6095 19.6974C20.4887 20.4035 21.972 20.105 22.8065 19.385C23.4284 18.8251 23.9628 18.1751 24.3918 17.4566C24.5307 17.2238 24.7844 17.0841 25.0554 17.0912C25.3263 17.0982 25.5724 17.251 25.699 17.4907C25.8256 17.7304 25.813 18.0197 25.666 18.2475C25.1579 19.0941 24.5253 19.8595 23.7895 20.518C22.9694 21.2099 21.9335 21.594 20.8605 21.6039Z"
                      fill="#DF3F01"
                    />
                    <path
                      d="M42.75 45H2.25C1.00792 44.9986 0.00136403 43.9921 0 42.75V15C1.179e-05 14.7092 0.168163 14.4446 0.431462 14.321C0.694762 14.1975 1.00574 14.2374 1.2294 14.4233L19.6322 29.7176C21.2974 31.0928 23.7043 31.0924 25.3689 29.7166L43.77 14.4233C43.9936 14.237 44.3049 14.1969 44.5684 14.3205C44.8319 14.4441 45.0002 14.7089 45 15V42.75C44.9986 43.9921 43.9921 44.9986 42.75 45ZM1.5 16.5985V42.75C1.50054 43.164 1.83601 43.4995 2.25 43.5H42.75C43.1641 43.4996 43.4996 43.1641 43.5 42.75V16.5985L26.3266 30.871C24.1061 32.706 20.8956 32.7065 18.6746 30.8721L1.5 16.5985Z"
                      fill="#DF3F01"
                    />
                    <path
                      d="M0.750734 15.75C0.424057 15.7503 0.134763 15.5391 0.0355086 15.2279C-0.0637457 14.9166 0.0498726 14.577 0.316409 14.3881L7.06641 9.60308C7.40436 9.36885 7.86788 9.4504 8.1056 9.7859C8.34331 10.1214 8.26657 10.5857 7.93356 10.8269L1.18356 15.6119C1.05717 15.7019 0.905862 15.7501 0.750734 15.75Z"
                      fill="#DF3F01"
                    />
                    <path
                      d="M44.2508 15.75C44.0956 15.7501 43.9443 15.7019 43.8179 15.6119L37.0679 10.8269C36.7349 10.5857 36.6582 10.1214 36.8959 9.7859C37.1336 9.4504 37.5971 9.36885 37.9351 9.60308L44.6851 14.3881C44.9516 14.577 45.0652 14.9166 44.966 15.2279C44.8667 15.5391 44.5774 15.7503 44.2508 15.75Z"
                      fill="#DF3F01"
                    />
                    <path
                      d="M29.4297 5.25C29.2744 5.25008 29.123 5.20182 28.9964 5.11192L25.4114 2.56942C23.7472 1.16316 21.3154 1.14851 19.6344 2.53462L16.0044 5.112C15.7858 5.26703 15.5011 5.29366 15.2575 5.18185C15.014 5.07003 14.8485 4.83677 14.8236 4.56992C14.7986 4.30307 14.9179 4.04318 15.1365 3.88815L18.7215 1.34565C20.9368 -0.465628 24.1254 -0.451221 26.3241 1.38L29.8641 3.88785C30.1309 4.07668 30.2447 4.41653 30.1454 4.72791C30.046 5.03929 29.7565 5.2505 29.4297 5.25Z"
                      fill="#DF3F01"
                    />
                    <path
                      d="M1.23897 44.595C0.9229 44.5953 0.640577 44.3974 0.533052 44.1001C0.425527 43.8029 0.515881 43.4702 0.758974 43.2682L17.874 29.0482C18.0796 28.8733 18.3634 28.8224 18.617 28.915C18.8706 29.0076 19.0549 29.2293 19.0995 29.4955C19.1441 29.7618 19.0422 30.0315 18.8327 30.2017L1.7177 44.4217C1.58332 44.5337 1.41392 44.595 1.23897 44.595Z"
                      fill="#DF3F01"
                    />
                    <path
                      d="M43.761 44.595C43.5862 44.5951 43.4169 44.5338 43.2828 44.4217L26.1678 30.2017C25.9582 30.0315 25.8563 29.7618 25.901 29.4956C25.9456 29.2294 26.1299 29.0077 26.3835 28.9151C26.6371 28.8225 26.9208 28.8734 27.1265 29.0482L44.241 43.2682C44.4841 43.4703 44.5745 43.803 44.467 44.1002C44.3594 44.3974 44.0771 44.5953 43.761 44.595Z"
                      fill="#DF3F01"
                    />
                    <path
                      d="M37.5 21.36C37.0858 21.36 36.75 21.0242 36.75 20.61V5.25584C36.7478 5.27159 36.7178 5.25037 36.6675 5.24999H8.3325C8.29935 5.24796 8.26681 5.25961 8.2425 5.28224L8.25 20.61C8.25 21.0242 7.91421 21.36 7.5 21.36C7.08579 21.36 6.75 21.0242 6.75 20.61V5.24999C6.7742 4.39941 7.48185 3.72866 8.3325 3.74999H36.6675C37.5181 3.72874 38.2257 4.39945 38.25 5.24999V20.61C38.25 21.0242 37.9142 21.36 37.5 21.36Z"
                      fill="#DF3F01"
                    />
                  </svg>
                </div>
                <h4 class="font-plus-jakarta-sans font-semibold text-[22px] leading-[32px] text-white mb-2">
                  Email Address
                </h4>
                <Link
                  class="font-jost font-normal text-[18px] leading-[28px] text-white block"
                  to="mailto:ratter2025@gmail.com"
                >
                  ratter2025@gmail.com
                </Link>
                <Link
                  class="font-jost font-normal text-[18px] leading-[28px] text-white block"
                  to="mailto:rattercontact@gmail.com"
                >
                  rattercontact@gmail.com
                </Link>
              </div>
            </div>
            <div
              class="col-span-4 wow bounceInRight"
              data-wow-duration="1s"
              data-wow-delay="1.5s"
            >
              <div class="contact-info-card bg-texture bg-no-repeat bg-cover bg-center py-[42px] px-8 relative after:absolute after:top-0 after:left-0 after:w-full after:h-[116px] after:bg-Dark-Cyan hover:after:bg-International-Orange text-center transition-all ease-linear duration-300 after:transition-all after:ease-linear after:duration-300">
                <div class="icon w-[120px] h-[120px] rounded-full border-[2px] border-International-Orange bg-white flex items-center justify-center mx-auto z-10 relative mb-5">
                  <svg
                    width="45"
                    height="45"
                    viewBox="0 0 45 45"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M22.5 0C13.7767 0 6.67969 7.09699 6.67969 15.8203C6.67969 18.7676 7.4961 21.6439 9.04122 24.1393L21.5995 44.3768C21.84 44.7645 22.2638 45 22.7196 45C22.7232 45 22.7266 45 22.7301 45C23.1899 44.9964 23.6145 44.7536 23.8507 44.3591L36.0889 23.9256C37.5487 21.4829 38.3203 18.6802 38.3203 15.8203C38.3203 7.09699 31.2233 0 22.5 0ZM33.8261 22.5719L22.6997 41.1492L11.2823 22.7501C9.99615 20.6731 9.29883 18.2769 9.29883 15.8203C9.29883 8.55088 15.2306 2.61914 22.5 2.61914C29.7694 2.61914 35.6924 8.55088 35.6924 15.8203C35.6924 18.204 35.041 20.539 33.8261 22.5719Z"
                      fill="#DF3F01"
                    />
                    <path
                      d="M22.5 7.91016C18.1383 7.91016 14.5898 11.4587 14.5898 15.8203C14.5898 20.1541 18.0806 23.7305 22.5 23.7305C26.9739 23.7305 30.4102 20.1065 30.4102 15.8203C30.4102 11.4587 26.8617 7.91016 22.5 7.91016ZM22.5 21.1113C19.577 21.1113 17.209 18.7354 17.209 15.8203C17.209 12.9125 19.5922 10.5293 22.5 10.5293C25.4078 10.5293 27.7822 12.9125 27.7822 15.8203C27.7822 18.6928 25.4693 21.1113 22.5 21.1113Z"
                      fill="#DF3F01"
                    />
                  </svg>
                </div>
                <h4 class="font-plus-jakarta-sans font-semibold text-[22px] leading-[32px] text-white mb-2">
                  Office Location
                </h4>
                <p class="font-jost font-normal text-[18px] leading-[28px] text-white block">
                  62 Arlington St. Suite 100 <br />
                  Boston, CA 01117, USA
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- contact-info --> */}

      {/* <!-- contact-form-map --> */}
      <div class="contact-form-map fade-in">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1737.6221882978507!2d-98.48650795000005!3d29.421653200000023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x865c58aa57e6a56f%3A0xf08a9ad66f03e879!2sHenry+B.+Gonzalez+Convention+Center!5e0!3m2!1sen!2sus!4v1393884854786"
          width="100%"
          height="612"
          frameborder="0"
          style={{ border: "0" }}
        ></iframe>
        <div class="form -mt-60 relative z-10">
          <div class="container">
            <div class="bg-Cyan">
              <div class="bg-texture bg-no-repeat bg-cover bg-center py-[82px] px-[105px]">
                <h2 class="skew-up font-plus-jakarta-sans font-semibold text-[45px] leading-[55px] text-white text-center mb-[60px]">
                  Have be any question? <br />
                  feel free to Contact
                </h2>
                <form class="" action="#">
                  <div class="grid grid-cols-12 gap-4">
                    <div class="col-span-6">
                      <div class="relative">
                        <input
                          type="text"
                          id="first-name"
                          class="block pb-2.5 pt-4 pl-5 w-full bg-transparent border border-white/30 focus:border-International-Orange appearance-none focus:outline-none focus:ring-0  peer font-Poppins font-normal text-[15px] leading-[26px] text-white"
                          placeholder=" "
                        />
                        <label
                          htmlFor="first-name"
                          class="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white absolute duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:bg-International-Orange peer-placeholder-shown:pl-5  peer-focus:top-[2px] peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:px-1 peer-focus:py-1 start-1"
                        >
                          First Name
                        </label>
                      </div>
                    </div>
                    <div class="col-span-6">
                      <div class="relative">
                        <input
                          type="text"
                          id="last-name"
                          class="block pb-2.5 pt-4 w-full bg-transparent border border-white/30 focus:border-International-Orange appearance-none focus:outline-none focus:ring-0  peer font-Poppins font-normal text-[15px] leading-[26px] text-white"
                          placeholder=" "
                        />
                        <label
                          htmlFor="last-name"
                          class="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white absolute duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:bg-International-Orange peer-placeholder-shown:pl-5  peer-focus:top-[2px] peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:px-1 peer-focus:py-1 start-1"
                        >
                          Last Name
                        </label>
                      </div>
                    </div>
                    <div class="col-span-6">
                      <div class="relative">
                        <input
                          type="text"
                          id="phone"
                          class="block pb-2.5 pt-4 w-full bg-transparent border border-white/30 focus:border-International-Orange appearance-none focus:outline-none focus:ring-0  peer font-Poppins font-normal text-[15px] leading-[26px] text-white"
                          placeholder=" "
                        />
                        <label
                          htmlFor="phone"
                          class="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white absolute duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:bg-International-Orange peer-placeholder-shown:pl-5  peer-focus:top-[2px] peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:px-1 peer-focus:py-1 start-1"
                        >
                          Phone
                        </label>
                      </div>
                    </div>
                    <div class="col-span-6">
                      <div class="relative">
                        <input
                          type="text"
                          id="Email-Address"
                          class="block pb-2.5 pt-4 w-full bg-transparent border border-white/30 focus:border-International-Orange appearance-none focus:outline-none focus:ring-0  peer font-Poppins font-normal text-[15px] leading-[26px] text-white"
                          placeholder=" "
                        />
                        <label
                          htmlFor="Email-Address"
                          class="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white absolute duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:bg-International-Orange peer-placeholder-shown:pl-5  peer-focus:top-[2px] peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:px-1 peer-focus:py-1 start-1"
                        >
                          Email Address
                        </label>
                      </div>
                    </div>
                    <div class="col-span-6">
                      <div class="relative">
                        <input
                          type="text"
                          id="Subject"
                          class="block pb-2.5 pt-4 w-full bg-transparent border border-white/30 focus:border-International-Orange appearance-none focus:outline-none focus:ring-0  peer font-Poppins font-normal text-[15px] leading-[26px] text-white"
                          placeholder=" "
                        />
                        <label
                          htmlFor="Subject"
                          class="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white absolute duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:bg-International-Orange peer-placeholder-shown:pl-5  peer-focus:top-[2px] peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:px-1 peer-focus:py-1 start-1"
                        >
                          Subject
                        </label>
                      </div>
                    </div>
                    <div class="col-span-6">
                      <div class="relative">
                        <input
                          type="text"
                          id="website"
                          class="block pb-2.5 pt-4 w-full bg-transparent border border-white/30 focus:border-International-Orange appearance-none focus:outline-none focus:ring-0  peer font-Poppins font-normal text-[15px] leading-[26px] text-white"
                          placeholder=" "
                        />
                        <label
                          htmlFor="website"
                          class="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white absolute duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:bg-International-Orange peer-placeholder-shown:pl-5  peer-focus:top-[2px] peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:px-1 peer-focus:py-1 start-1"
                        >
                          website
                        </label>
                      </div>
                    </div>
                    <div class="col-span-12">
                      <div class="relative">
                        <textarea
                          type="text"
                          id="textarea"
                          rows="6"
                          class="block pb-2.5 pt-4 w-full bg-transparent border border-white/30 focus:border-International-Orange appearance-none focus:outline-none focus:ring-0 peer font-Poppins font-normal text-[15px] leading-[26px] text-white"
                          placeholder=" "
                        ></textarea>
                        <label
                          htmlFor="textarea"
                          class="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white absolute duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:bg-International-Orange peer-placeholder-shown:pl-5  peer-focus:top-[2px] peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:px-1 peer-focus:py-1 start-1"
                        >
                          Message
                        </label>
                      </div>
                    </div>
                    <div class="col-span-12 text-center">
                      <Link
                        to="#"
                        class="btn inline-flex items-center justify-center gap-[7px] font-jost font-medium text-[14px] md:text-[18px] leading-[26px] text-white bg-International-Orange py-[8px] md:py-[22.5px] px-[20px] md:px-[31px] mt-[26px] rounded-md"
                      >
                        <span class="btn__ink"></span>
                        <div class="btn__inner">Send Message</div>
                        <span>
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 13 13"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clipPath="url(#clip0_1034_767)">
                              <path
                                d="M0 6.5C0 8.22391 0.68482 9.87721 1.90381 11.0962C3.12279 12.3152 4.77609 13 6.5 13C8.22391 13 9.87721 12.3152 11.0962 11.0962C12.3152 9.87721 13 8.22391 13 6.5C13 4.77609 12.3152 3.12279 11.0962 1.90381C9.87721 0.68482 8.22391 0 6.5 0C4.77609 0 3.12279 0.68482 1.90381 1.90381C0.68482 3.12279 0 4.77609 0 6.5ZM7.13477 9.77539C6.89609 10.0141 6.51016 10.0141 6.27402 9.77539C6.03789 9.53672 6.03535 9.15078 6.27402 8.91465L8.07676 7.11191L3.45312 7.10938C3.11543 7.10938 2.84375 6.8377 2.84375 6.5C2.84375 6.1623 3.11543 5.89062 3.45312 5.89062H8.07676L6.27402 4.08789C6.03535 3.84922 6.03535 3.46328 6.27402 3.22715C6.5127 2.99102 6.89863 2.98848 7.13477 3.22715L9.97852 6.06836C10.2172 6.30703 10.2172 6.69297 9.97852 6.9291L7.13477 9.77539Z"
                                fill="white"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_1034_767">
                                <rect width="13" height="13" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                        </span>
                      </Link>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- contact-form-map --> */}
    </>
  );
};

export default ContactUs;
