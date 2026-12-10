In this practice let's build a **FitWave Studio Application** by applying the
Next.js routing concepts we have learned till now.

### Project Set Up Instructions

- Download dependencies by running `npm install`
- Start up the app using `npm run dev`

### Project Completion Instructions

#### Add Functionality

The app must have the following functionalities

- The app should have the following routes, created using the **App Router**
  file-based routing system.

  |    Route    |             File              | Component Name |
  | :---------: | :---------------------------: | :------------: |
  |      /      |      `src/app/page.tsx`       |     `Home`     |
  |  /classes   |  `src/app/classes/page.tsx`   |   `Classes`    |
  |  /trainers  |  `src/app/trainers/page.tsx`  |   `Trainers`   |
  | /membership | `src/app/membership/page.tsx` |  `Membership`  |

- Every route should display the `Header` component at the top.

- The `Header` component should be created in the `src/app/components` folder
  and should contain the following links, created using the `Link` component
  from `next/link`.

  |     Text     | Navigates To |
  | :----------: | :----------: |
  | FitWave logo |      /       |
  |     Home     |      /       |
  |   Classes    |   /classes   |
  |   Trainers   |  /trainers   |
  |  Membership  | /membership  |

- When the **Home** route is opened,

  - The tagline, heading and description should be displayed
  - When the **Explore Classes** link is clicked, the page should navigate to
    the **Classes** route
  - When the **View Membership** link is clicked, the page should navigate to
    the **Membership** route

- When the **Classes** route is opened, the **Our Classes** heading and the list
  of classes should be displayed.

  |       Class       |          Info           |                         Description                          |
  | :---------------: | :---------------------: | :----------------------------------------------------------: |
  |    Power Yoga     |   60 mins \| Beginner   | Build flexibility and core strength with flowing yoga poses. |
  |    HIIT Blast     | 45 mins \| Intermediate |   Short bursts of intense exercise to burn calories fast.    |
  | Strength Training |   50 mins \| Advanced   |   Lift weights with proper form to build muscle and power.   |
  |    Zumba Dance    |   40 mins \| Beginner   |      A fun dance workout set to energetic Latin music.       |

- When the **Trainers** route is opened, the **Meet Our Trainers** heading and
  the list of trainers should be displayed. The avatar of each trainer should
  show the first letter of their name.

  |   Trainer   |     Specialization      | Experience |
  | :---------: | :---------------------: | :--------: |
  | Ananya Rao  |     Yoga & Mobility     |  6 years   |
  | Rahul Verma | Strength & Conditioning |  8 years   |
  | Meera Iyer  |      Dance Fitness      |  4 years   |

- When the **Membership** route is opened,

  - The **Membership Plans** heading and the list of plans should be displayed

    |   Plan   |     Price      |                       Features                        |
    | :------: | :------------: | :---------------------------------------------------: |
    |  Basic   |  ₹999 / month  |     Access to gym floor, 2 group classes per week     |
    | Standard | ₹1,799 / month |     Access to gym floor, Unlimited group classes      |
    | Premium  | ₹2,999 / month | Unlimited group classes, 4 personal training sessions |

  - When the **Back to Home** link is clicked, the page should navigate to the
    **Home** route

- Your task is to complete the implementation of
  - `src/app/components/Header/index.tsx`
  - `src/app/components/Header/index.css`
  - `src/app/page.tsx`
  - `src/app/page.css`
  - `src/app/classes/page.tsx`
  - `src/app/classes/index.css`
  - `src/app/trainers/page.tsx`
  - `src/app/trainers/index.css`
  - `src/app/membership/page.tsx`
  - `src/app/membership/index.css`

#### Quick Tip

- To create a route, create a folder inside the `app` directory and add a
  `page.tsx` file inside it. The folder name becomes the route path.
- To navigate between routes, import the `Link` component as
  - `import Link from 'next/link'`
- Use the `href` attribute of the `Link` component to specify the path

  ```
  <Link href="/classes">Classes</Link>
  ```

- The `components` folder does not have a `page.tsx` file, so it is not
  accessible as a route. Files like `index.css` are also never accessible as
  routes.

> #### Important Note
>
> **The following instructions are required for the tests to pass**
>
> - Each route folder name should be in lowercase as given in the routes table.
> - Each `page.tsx` file should have a **default export** of its component.
> - All the links should be implemented using the `Link` component from
>   `next/link` with the `href` values given in the links table.
> - The class name, trainer name and plan name should be displayed using an HTML
>   heading element.

### Resources

#### Colors

<div style="background-color: #0f172a; width: 150px; padding: 10px; color: white">Hex: #0f172a</div>
<div style="background-color: #f97316; width: 150px; padding: 10px; color: white">Hex: #f97316</div>
<div style="background-color: #fff7ed; width: 150px; padding: 10px; color: black">Hex: #fff7ed</div>
<div style="background-color: #475569; width: 150px; padding: 10px; color: white">Hex: #475569</div>
<div style="background-color: #e2e8f0; width: 150px; padding: 10px; color: black">Hex: #e2e8f0</div>
<div style="background-color: #ffffff; width: 150px; padding: 10px; color: black">Hex: #ffffff</div>

#### Font-families

- Roboto

> ### _Things to Keep in Mind_
>
> - All components you implement should go in the `src/app/components`
>   directory.
> - All routes you create should go in the `src/app` directory.
> - Don't change the component folder names as those are the files being
>   imported into the tests.
> - **Do not remove the pre-filled code**
> - Want to quickly review some of the concepts you’ve been learning? Take a
>   look at the Cheat Sheets.
