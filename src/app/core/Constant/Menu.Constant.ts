 

export const MenuConstant = {
    navItems: [
        {
            label: 'Crud',
            icon: '◈',
            color: '#6ee7f7',
            children: [
                {
                    label: 'Modal Popup Crud',
                    route: '/Modal Popup',
                    icon: '⟡',
                    badge: 'Core',
                    description: 'ngIf, ngFor, ngSwitch & more',
                },
                {
                    label: 'side-panel',
                    route: '/side-panel',
                    icon: '↺',
                    description: 'OnInit, OnDestroy, OnChanges',
                },
                {
                    label: 'Inline Table Crud',
                    route: '/inline-table',
                    icon: '⇄',
                    badge: 'Popular',
                    description: 'Input, Output, EventEmitter',
                },
                {
                    label: 'Form-Table Crud',
                    route: '/form-table',
                    icon: '⊞',
                    description: 'ng-content, ng-template',
                },
                {
                    label: 'User List',
                    route: '/list-view',
                    icon: '⬡',
                    badge: 'Advanced',
                    description: 'ViewContainerRef, ComponentRef',
                },
            ],
        },
        {
            label: 'Forms',
            icon: '⊟',
            color: '#34d399',
            children: [
                {
                    label: 'Depedent Dropdwon',
                    route: '/depedent-dropdwon',
                    icon: '✦',
                    description: 'ngModel, ngForm directives',
                },
                {
                    label: 'Reactive Forms',
                    route: '/forms/reactive',
                    icon: '◉',
                    badge: 'Recommended',
                    description: 'FormBuilder, FormGroup, FormControl',
                },
                {
                    label: 'Custom Validators',
                    route: '/forms/validators',
                    icon: '✓',
                    description: 'Sync & async validators',
                },
                {
                    label: 'Form Arrays',
                    route: '/forms/arrays',
                    icon: '⊞',
                    description: 'Dynamic form fields',
                },
            ],
        },
        {
            label: 'Routing',
            icon: '⇢',
            color: '#a78bfa',
            children: [
                {
                    label: 'Basic Routing',
                    route: '/routing/basics',
                    icon: '→',
                    description: 'RouterModule, routes config',
                },
                {
                    label: 'Lazy Loading',
                    route: '/routing/lazy',
                    icon: '◎',
                    badge: 'Perf',
                    description: 'loadChildren, code splitting',
                },
                {
                    label: 'Route Guards',
                    route: '/routing/guards',
                    icon: '⊛',
                    description: 'CanActivate, CanDeactivate',
                },
                {
                    label: 'Route Resolvers',
                    route: '/routing/resolvers',
                    icon: '⟳',
                    description: 'Pre-fetch data before navigation',
                },
                {
                    label: 'Child Routes',
                    route: '/routing/children',
                    icon: '⤷',
                    description: 'Nested routing & outlets',
                },
            ],
        },
        
        {
            label: 'Services & DI',
            icon: '⬡',
            color: '#fb923c',
            children: [
                {
                    label: 'HTTP Client',
                    route: '/services/http',
                    icon: '⇅',
                    badge: 'Core',
                    description: 'GET, POST, interceptors',
                },
                {
                    label: 'Dependency Injection',
                    route: '/services/di',
                    icon: '⊕',
                    description: 'Providers, tokens, scopes',
                },
                {
                    label: 'Custom Services',
                    route: '/services/custom',
                    icon: '⚙',
                    description: 'Injectable services patterns',
                },
                {
                    label: 'HTTP Interceptors',
                    route: '/services/interceptors',
                    icon: '⊶',
                    badge: 'Auth',
                    description: 'Token, error, loading',
                },
            ],
        },
        {
            label: 'State',
            icon: '◈',
            color: '#f472b6',
            children: [
                {
                    label: 'RxJS Patterns',
                    route: '/state/rxjs',
                    icon: '∿',
                    badge: 'Essential',
                    description: 'Observables, operators, subjects',
                },
                {
                    label: 'Angular Signals',
                    route: '/state/signals',
                    icon: '◎',
                    badge: 'New',
                    description: 'signal(), computed(), effect()',
                },
                {
                    label: 'NgRx Store',
                    route: '/state/ngrx',
                    icon: '⬡',
                    description: 'Actions, reducers, selectors',
                },
                {
                    label: 'Component Store',
                    route: '/state/component-store',
                    icon: '⊟',
                    description: 'Local state management',
                },
            ],
        },
        {
            label: 'Advanced',
            icon: '⚡',
            color: '#facc15',
            children: [
                {
                    label: 'Change Detection',
                    route: '/advanced/change-detection',
                    icon: '⟳',
                    badge: 'Perf',
                    description: 'OnPush, markForCheck, zones',
                },
                {
                    label: 'Performance',
                    route: '/advanced/performance',
                    icon: '▲',
                    description: 'TrackBy, pure pipes, memoize',
                },
                {
                    label: 'Custom Pipes',
                    route: '/advanced/pipes',
                    icon: '⊢',
                    description: 'Transform, async pipes',
                },
                {
                    label: 'Testing',
                    route: '/advanced/testing',
                    icon: '◈',
                    description: 'Jasmine, TestBed, mocking',
                },
                {
                    label: 'Standalone APIs',
                    route: '/advanced/standalone',
                    icon: '✦',
                    badge: 'v17+',
                    description: 'Standalone components & APIs',
                },
            ],
        },
    ]
}

