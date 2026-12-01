import { getDummyResume } from '@/utils/dummyResume';
import { mount, VueWrapper } from '@vue/test-utils';
import { describe, expect, it, vi, type Mock } from 'vitest';
import { createTestingPinia } from '@pinia/testing';
import FormField from '@/components/FormField.vue';
import OnlineProfileFields from '../OnlineProfileFields.vue';
import { useResumeStore } from '@/stores/resume';

vi.mock('@/stores/resume');

describe('OnlineProfileFields.vue', () => {
    function getMountedComponent(): VueWrapper {
        return mount(OnlineProfileFields, {
            global: {
                plugins: [
                    createTestingPinia({
                        createSpy: vi.fn,
                        initialState: {
                            resume: getDummyResume(),
                        },
                    }),
                ],
            },
        });
    }

    it('labels the name and URL fields of each profile', () => {
        const wrapper = getMountedComponent();

        expect(wrapper.find('fieldset#onlineProfiles legend').text()).toBe('Online Profiles');

        const labels = wrapper
            .findAllComponents(FormField)
            .filter((field) => ['online-profile-0', 'online-profile-url-0'].includes(field.vm.$props.id))
            .map((field) => field.vm.$props.label);

        expect(labels).toEqual(['Online Profile', 'Profile URL']);
    });

    it('stores a new profile', async () => {
        const store = useResumeStore();
        const wrapper = getMountedComponent();
        (store.setOnlineProfiles as Mock).mockReset();

        await wrapper.find('fieldset#onlineProfiles button[data-action="add"]').trigger('click');

        const field = wrapper.find<HTMLInputElement>('#online-profile-2');
        field.element.value = 'Mastodon';
        await field.trigger('input');

        expect(store.setOnlineProfiles).toHaveBeenCalled();
    });
});
